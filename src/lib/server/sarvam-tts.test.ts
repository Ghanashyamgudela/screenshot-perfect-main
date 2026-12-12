import { afterEach, describe, expect, it, vi } from "vitest";

import { GRANDMA_VOICE_SETTINGS } from "@/lib/grandma-voice-config";

import { handleSarvamSpeechRequest } from "./sarvam-tts";

function speechRequest(text: string) {
  return new Request("https://kids.test/api/speech/synthesize", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://kids.test",
    },
    body: JSON.stringify({ text }),
  });
}

describe("handleSarvamSpeechRequest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("validates the request before contacting Sarvam", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await handleSarvamSpeechRequest(
      new Request("https://kids.test/api/speech/synthesize", { method: "GET" }),
      {},
    );

    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("POST");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the configured Telugu voice request and returns decoded MP3 bytes", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(Response.json({ request_id: "request-1", audios: ["SUQz"] }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await handleSarvamSpeechRequest(speechRequest("అమ్మా! సిద్ధంగా ఉన్నావా?"), {
      SARVAM_API_KEY: "unit-test-key",
    });

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("audio/mpeg");
    const audio = new Uint8Array(await response.arrayBuffer());
    expect(Array.from(audio)).toEqual([73, 68, 51]);
    expect(new TextDecoder().decode(audio)).not.toContain("unit-test-key");
    expect(fetchMock).toHaveBeenCalledOnce();

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.sarvam.ai/text-to-speech");
    expect(new Headers(init.headers).get("api-subscription-key")).toBe("unit-test-key");
    expect(JSON.parse(String(init.body))).toEqual({
      text: "అమ్మా! సిద్ధంగా ఉన్నావా?",
      ...GRANDMA_VOICE_SETTINGS,
    });
  });

  it("explains exhausted credits without exposing provider response details", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(Response.json({ error: "private provider response" }, { status: 402 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await handleSarvamSpeechRequest(speechRequest("సరైన సమాధానం పులి."), {
      SARVAM_API_KEY: "unit-test-key",
    });

    expect(response.status).toBe(402);
    await expect(response.json()).resolves.toEqual({
      error: "సర్వం క్రెడిట్‌లు ముగిసివుండవచ్చు. మీ ఖాతాలో మిగిలిన క్రెడిట్‌లను తనిఖీ చేయండి.",
    });
  });

  it("returns an explicit configuration error when the server key is missing", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await handleSarvamSpeechRequest(speechRequest("నమస్కారం!"), {});

    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
    await expect(response.json()).resolves.toEqual({
      error: "అమ్మమ్మ వాయిస్ సెటప్ కాలేదు. సర్వర్‌లో SARVAM_API_KEY అమర్చండి.",
    });
  });
});
