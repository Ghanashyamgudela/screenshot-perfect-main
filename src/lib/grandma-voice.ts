import { GRANDMA_VOICE_SETTINGS } from "@/lib/grandma-voice-config";

const SPEECH_ENDPOINT = "/api/speech/synthesize";
const CACHE_DATABASE = "chinnari-grandma-speech";
const CACHE_STORE = "audio";
const CACHE_VERSION = 1;
const MAX_CACHE_ENTRIES = 64;

export type GrandmaVoiceState = "idle" | "loading" | "playing" | "caching";

export type GrandmaSpeechResult = {
  cached: boolean;
  cacheWarning?: string;
};

type AudioCacheRecord = {
  key: string;
  audio: Blob;
  savedAt: number;
};

type CacheLookup = {
  audio?: Blob;
  warning?: string;
};

const memoryCache = new Map<string, Blob>();
let databasePromise: Promise<IDBDatabase> | undefined;
let stopActiveAudio: (() => void) | undefined;

export async function speakGrandma(
  text: string,
  signal: AbortSignal,
  onStateChange?: (state: GrandmaVoiceState) => void,
): Promise<GrandmaSpeechResult> {
  const cachedAudio = await getSpeechAudio(text, signal, onStateChange);
  if (signal.aborted) throw createAbortError();

  onStateChange?.("playing");
  await playAudio(cachedAudio.audio, signal);
  onStateChange?.("idle");
  return {
    cached: cachedAudio.cached,
    ...(cachedAudio.cacheWarning ? { cacheWarning: cachedAudio.cacheWarning } : {}),
  };
}

export async function cacheGrandmaSpeech(
  text: string,
  signal: AbortSignal,
  onStateChange?: (state: GrandmaVoiceState) => void,
): Promise<GrandmaSpeechResult> {
  onStateChange?.("caching");
  const result = await getSpeechAudio(text, signal, onStateChange, "caching");
  onStateChange?.("idle");
  return {
    cached: result.cached,
    ...(result.cacheWarning ? { cacheWarning: result.cacheWarning } : {}),
  };
}

async function getSpeechAudio(
  text: string,
  signal: AbortSignal,
  onStateChange?: (state: GrandmaVoiceState) => void,
  loadingState: GrandmaVoiceState = "loading",
): Promise<{
  audio: Blob;
  cached: boolean;
  cacheWarning?: string;
}> {
  const normalizedText = text.trim();
  if (!normalizedText || normalizedText.length > 500) {
    throw new Error("వాయిస్ వచనం 1 నుంచి 500 అక్షరాల మధ్య ఉండాలి.");
  }
  if (signal.aborted) throw createAbortError();

  const key = makeCacheKey(normalizedText);
  const lookup = await readCache(key);
  if (signal.aborted) throw createAbortError();
  if (lookup.audio) {
    return {
      audio: lookup.audio,
      cached: true,
      ...(lookup.warning ? { cacheWarning: lookup.warning } : {}),
    };
  }

  onStateChange?.(loadingState);
  const response = await fetch(SPEECH_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: normalizedText }),
    signal,
  });
  if (!response.ok) {
    throw new Error(await getSpeechError(response));
  }

  const audio = await response.blob();
  if (!audio.size || audio.type !== "audio/mpeg") {
    throw new Error("సర్వం నుంచి సరైన MP3 ఆడియో అందలేదు.");
  }
  rememberAudio(key, audio);

  const cacheWarning = await writeCache({ key, audio, savedAt: Date.now() });
  return {
    audio,
    cached: false,
    ...(cacheWarning || lookup.warning ? { cacheWarning: cacheWarning ?? lookup.warning } : {}),
  };
}

async function getSpeechError(response: Response): Promise<string> {
  let message = `సర్వం వాయిస్ సేవ స్పందించలేదు (${response.status}).`;
  try {
    const payload: unknown = await response.json();
    if (
      typeof payload === "object" &&
      payload !== null &&
      "error" in payload &&
      typeof payload.error === "string"
    ) {
      message = payload.error;
    }
  } catch {
    return message;
  }
  return message;
}

function makeCacheKey(text: string): string {
  return JSON.stringify({ text, ...GRANDMA_VOICE_SETTINGS });
}

async function readCache(key: string): Promise<CacheLookup> {
  const inMemoryAudio = memoryCache.get(key);
  if (inMemoryAudio) return { audio: inMemoryAudio };
  if (typeof indexedDB === "undefined") {
    return { warning: "ఈ బ్రౌజర్ ఆడియోను తర్వాతి సందర్శనల కోసం సేవ్ చేయలేకపోతోంది." };
  }

  try {
    const database = await openCacheDatabase();
    const record = await new Promise<AudioCacheRecord | undefined>((resolve, reject) => {
      const request = database
        .transaction(CACHE_STORE, "readonly")
        .objectStore(CACHE_STORE)
        .get(key);
      request.onsuccess = () => resolve(request.result as AudioCacheRecord | undefined);
      request.onerror = () => reject(request.error ?? new Error("Could not read the audio cache."));
    });
    if (!record) return {};
    rememberAudio(key, record.audio);
    return { audio: record.audio };
  } catch {
    return { warning: "సేవ్ చేసిన ఆడియో చదవలేకపోయాం; ఈ అభ్యర్థనకు క్రెడిట్‌లు ఖర్చవవచ్చు." };
  }
}

async function writeCache(record: AudioCacheRecord): Promise<string | undefined> {
  rememberAudio(record.key, record.audio);
  if (typeof indexedDB === "undefined") {
    return "ఈ బ్రౌజర్ ఆడియోను తర్వాతి సందర్శనల కోసం సేవ్ చేయలేకపోతోంది.";
  }

  try {
    const database = await openCacheDatabase();
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(CACHE_STORE, "readwrite");
      const store = transaction.objectStore(CACHE_STORE);
      store.put(record);
      const request = store.getAll();

      request.onsuccess = () => {
        const records = (request.result as AudioCacheRecord[]).sort(
          (left, right) => left.savedAt - right.savedAt,
        );
        for (const expired of records.slice(0, Math.max(0, records.length - MAX_CACHE_ENTRIES))) {
          store.delete(expired.key);
        }
      };
      transaction.oncomplete = () => resolve();
      transaction.onerror = () =>
        reject(transaction.error ?? new Error("Could not save audio to the local cache."));
      transaction.onabort = () =>
        reject(transaction.error ?? new Error("Audio cache transaction was aborted."));
    });
    return undefined;
  } catch {
    return "ఆడియోను స్థానికంగా సేవ్ చేయలేకపోయాం; మళ్లీ వినడానికి క్రెడిట్‌లు ఖర్చవవచ్చు.";
  }
}

function openCacheDatabase(): Promise<IDBDatabase> {
  if (databasePromise) return databasePromise;
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("IndexedDB is unavailable."));
  }

  databasePromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(CACHE_DATABASE, CACHE_VERSION);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(CACHE_STORE)) {
        request.result.createObjectStore(CACHE_STORE, { keyPath: "key" });
      }
    };
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => {
        database.close();
        databasePromise = undefined;
      };
      resolve(database);
    };
    request.onerror = () =>
      reject(request.error ?? new Error("Could not open the local audio cache."));
    request.onblocked = () => reject(new Error("The local audio cache is blocked."));
  }).catch((error: unknown) => {
    databasePromise = undefined;
    throw error;
  });

  return databasePromise;
}

function rememberAudio(key: string, audio: Blob): void {
  memoryCache.delete(key);
  memoryCache.set(key, audio);
  while (memoryCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey === undefined) break;
    memoryCache.delete(oldestKey);
  }
}

function playAudio(blob: Blob, signal: AbortSignal): Promise<void> {
  if (signal.aborted) return Promise.reject(createAbortError());

  stopActiveAudio?.();
  const audioUrl = URL.createObjectURL(blob);
  const audio = new Audio(audioUrl);

  return new Promise((resolve, reject) => {
    const cleanup = () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      signal.removeEventListener("abort", onAbort);
      URL.revokeObjectURL(audioUrl);
      if (stopActiveAudio === onAbort) stopActiveAudio = undefined;
    };
    const onEnded = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error("Audio playback failed."));
    };
    const onAbort = () => {
      audio.pause();
      cleanup();
      reject(createAbortError());
    };

    stopActiveAudio = onAbort;
    audio.addEventListener("ended", onEnded, { once: true });
    audio.addEventListener("error", onError, { once: true });
    signal.addEventListener("abort", onAbort, { once: true });

    audio.play().catch((error: unknown) => {
      cleanup();
      reject(error instanceof Error ? error : new Error("Audio playback was blocked."));
    });
  });
}

function createAbortError(): DOMException {
  return new DOMException("Speech playback was stopped.", "AbortError");
}
