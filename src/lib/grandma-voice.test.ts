import { afterEach, describe, expect, it, vi } from "vitest";

import { cacheGrandmaSpeech, speakGrandma } from "./grandma-voice";

const createdAudio: MockAudio[] = [];

class MockAudio extends EventTarget {
  paused = false;

  constructor(readonly source: string) {
    super();
    createdAudio.push(this);
  }

  play(): Promise<void> {
    return Promise.resolve();
  }

  pause(): void {
    this.paused = true;
  }
}

const NativeURL = globalThis.URL;

class MockURL extends NativeURL {
  static override createObjectURL = vi.fn(() => "blob:test-audio");
  static override revokeObjectURL = vi.fn();
}

describe("Grandma speech playback", () => {
  afterEach(() => {
    createdAudio.length = 0;
    vi.unstubAllGlobals();
  });

  it("plays pre-generated audio from the cache without another backend request", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(new Uint8Array([73, 68, 51]), {
        headers: { "content-type": "audio/mpeg" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("Audio", MockAudio);
    vi.stubGlobal("URL", MockURL);
    vi.stubGlobal("indexedDB", undefined);

    const text = `తెలుగు క్యాష్ పరీక్ష ${Date.now()}`;
    const controller = new AbortController();
    const preload = cacheGrandmaSpeech(text, controller.signal);

    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
    await preload;

    const playback = speakGrandma(text, controller.signal);
    await vi.waitFor(() => expect(createdAudio).toHaveLength(1));
    createdAudio[0]?.dispatchEvent(new Event("ended"));

    await expect(playback).resolves.toMatchObject({ cached: true });
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("stops currently playing audio when its signal is aborted", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(new Uint8Array([73, 68, 51]), {
        headers: { "content-type": "audio/mpeg" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("Audio", MockAudio);
    vi.stubGlobal("URL", MockURL);
    vi.stubGlobal("indexedDB", undefined);

    const controller = new AbortController();
    const playback = speakGrandma(`ఆపే పరీక్ష ${Date.now()}`, controller.signal);
    await vi.waitFor(() => expect(createdAudio).toHaveLength(1));

    controller.abort();

    await expect(playback).rejects.toMatchObject({ name: "AbortError" });
    expect(createdAudio[0]?.paused).toBe(true);
  });
});
