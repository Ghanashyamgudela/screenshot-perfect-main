import { GRANDMA_VOICE_SETTINGS } from "@/lib/grandma-voice-config";

const SARVAM_TTS_ENDPOINT = "https://api.sarvam.ai/text-to-speech";
const MAX_SPEECH_LENGTH = 500;
const MAX_REQUEST_BYTES = 4096;
const MAX_AUDIO_BYTES = 5 * 1024 * 1024;

export async function handleSarvamSpeechRequest(request: Request, env: unknown): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Use POST to request Telugu speech." }, 405, {
      allow: "POST",
    });
  }

  const origin = request.headers.get("origin");
  if (origin && !isSameOrigin(origin, request.url)) {
    return jsonResponse({ error: "Cross-origin speech requests are not allowed." }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonResponse({ error: "Send the speech text as JSON." }, 415);
  }

  let payload: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_REQUEST_BYTES) {
      return jsonResponse({ error: "Speech request is too large." }, 413);
    }
    payload = JSON.parse(body);
  } catch {
    return jsonResponse({ error: "Speech request must contain valid JSON." }, 400);
  }

  if (!isRecord(payload) || typeof payload["text"] !== "string") {
    return jsonResponse({ error: "Speech text is required." }, 400);
  }

  const text = payload["text"].trim();
  if (!text || text.length > MAX_SPEECH_LENGTH) {
    return jsonResponse(
      { error: `Speech text must be between 1 and ${MAX_SPEECH_LENGTH} characters.` },
      400,
    );
  }

  const apiKey = readSarvamApiKey(env);
  if (!apiKey) {
    return jsonResponse({ error: "అమ్మమ్మ వాయిస్ సెటప్ కాలేదు. సర్వర్‌లో SARVAM_API_KEY అమర్చండి." }, 503);
  }

  try {
    const providerResponse = await fetch(SARVAM_TTS_ENDPOINT, {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({ text, ...GRANDMA_VOICE_SETTINGS }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!providerResponse.ok) {
      return providerErrorResponse(providerResponse.status);
    }

    let responsePayload: unknown;
    try {
      responsePayload = await providerResponse.json();
    } catch {
      return jsonResponse({ error: "సర్వం నుంచి సరైన ఆడియో స్పందన రాలేదు." }, 502);
    }

    const encodedAudio = isRecord(responsePayload) ? responsePayload["audios"] : undefined;
    const firstAudio = Array.isArray(encodedAudio) ? encodedAudio[0] : undefined;
    if (typeof firstAudio !== "string") {
      return jsonResponse({ error: "సర్వం నుంచి తయారైన ఆడియో అందలేదు." }, 502);
    }

    let audio: Uint8Array;
    try {
      audio = decodeBase64Audio(firstAudio);
    } catch {
      return jsonResponse({ error: "సర్వం నుంచి సరైన ఆడియో డేటా రాలేదు." }, 502);
    }

    if (audio.byteLength === 0 || audio.byteLength > MAX_AUDIO_BYTES) {
      return jsonResponse({ error: "సర్వం ఆడియో పరిమితికి మించిన పరిమాణంలో ఉంది." }, 502);
    }

    const audioBuffer = new ArrayBuffer(audio.byteLength);
    new Uint8Array(audioBuffer).set(audio);

    return new Response(audioBuffer, {
      headers: {
        "content-type": "audio/mpeg",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      },
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return jsonResponse(
      {
        error: timedOut
          ? "సర్వం వాయిస్‌కు ఎక్కువ సమయం పడుతోంది. మళ్లీ ప్రయత్నించండి."
          : "సర్వం వాయిస్ సేవ ప్రస్తుతం అందుబాటులో లేదు.",
      },
      502,
    );
  }
}

function decodeBase64Audio(value: string): Uint8Array {
  if (
    value.length > Math.ceil((MAX_AUDIO_BYTES * 4) / 3) + 4 ||
    value.length % 4 !== 0 ||
    !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)
  ) {
    throw new Error("Invalid base64 audio.");
  }

  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function providerErrorResponse(status: number): Response {
  if (status === 402) {
    return jsonResponse({ error: "సర్వం క్రెడిట్‌లు ముగిసివుండవచ్చు. మీ ఖాతాలో మిగిలిన క్రెడిట్‌లను తనిఖీ చేయండి." }, 402);
  }
  if (status === 401 || status === 403) {
    return jsonResponse(
      { error: "సర్వం కీ లేదా ఖాతాను అనుమతించలేదు. సర్వర్ కీ, ఖాతా క్రెడిట్‌లను తనిఖీ చేయండి." },
      status,
    );
  }
  if (status === 429) {
    return jsonResponse(
      {
        error: "సర్వం అభ్యర్థన లేదా వినియోగ పరిమితి చేరింది. క్రెడిట్‌లు తనిఖీ చేసి తర్వాత ప్రయత్నించండి.",
      },
      429,
    );
  }
  return jsonResponse(
    {
      error:
        status >= 500
          ? "సర్వం వాయిస్ సేవ ప్రస్తుతం అందుబాటులో లేదు."
          : `సర్వం వాయిస్ తయారీ విఫలమైంది (HTTP ${status}).`,
    },
    502,
  );
}

function readSarvamApiKey(env: unknown): string | null {
  const processEnvironment = Reflect.get(Reflect.get(globalThis, "process") ?? {}, "env");
  const key =
    readStringValue(env, "SARVAM_API_KEY") ?? readStringValue(processEnvironment, "SARVAM_API_KEY");
  return key;
}

function readStringValue(source: unknown, key: string): string | null {
  if (!isRecord(source)) return null;
  const value = source[key];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isSameOrigin(origin: string, requestUrl: string): boolean {
  try {
    return new URL(origin).origin === new URL(requestUrl).origin;
  } catch {
    return false;
  }
}

function jsonResponse(
  payload: { error: string },
  status: number,
  headers: Record<string, string> = {},
): Response {
  return Response.json(payload, {
    status,
    headers: {
      "cache-control": "no-store",
      ...headers,
    },
  });
}
