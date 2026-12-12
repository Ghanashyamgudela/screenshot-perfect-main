import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import { Download, LoaderCircle, RotateCcw, Square, Volume2 } from "lucide-react";

import { GRANDMA_TEST_GREETING } from "@/lib/grandma-voice-config";
import { cacheGrandmaSpeech, speakGrandma, type GrandmaVoiceState } from "@/lib/grandma-voice";

export type GrandmaVoiceHandle = {
  speak: (text: string) => Promise<string | null>;
  stop: () => void;
};

type GrandmaVoiceProps = {
  text: string;
  preloadTexts: readonly string[];
  disabled?: boolean;
  className?: string;
  onStateChange?: (state: GrandmaVoiceState) => void;
};

export const GrandmaVoice = forwardRef<GrandmaVoiceHandle, GrandmaVoiceProps>(function GrandmaVoice(
  { text, preloadTexts, disabled = false, className = "", onStateChange },
  ref,
) {
  const [state, setState] = useState<GrandmaVoiceState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [preloadProgress, setPreloadProgress] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const operationIdRef = useRef(0);

  const updateState = useCallback(
    (nextState: GrandmaVoiceState) => {
      setState(nextState);
      onStateChange?.(nextState);
    },
    [onStateChange],
  );

  const stop = useCallback(() => {
    operationIdRef.current += 1;
    controllerRef.current?.abort();
    controllerRef.current = null;
    setPreloadProgress(null);
    updateState("idle");
  }, [updateState]);

  const speak = useCallback(
    async (speechText: string): Promise<string | null> => {
      stop();
      const operationId = operationIdRef.current;
      const controller = new AbortController();
      controllerRef.current = controller;
      setError(null);
      setNotice(null);
      setPreloadProgress(null);

      try {
        const result = await speakGrandma(speechText, controller.signal, updateState);
        if (operationId === operationIdRef.current) {
          setNotice(result.cacheWarning ?? null);
        }
        return null;
      } catch (caught) {
        if (controller.signal.aborted) return null;
        const message =
          caught instanceof Error ? caught.message : "అమ్మమ్మ గొంతు ప్రస్తుతం అందుబాటులో లేదు.";
        if (operationId === operationIdRef.current) setError(message);
        return message;
      } finally {
        if (operationId === operationIdRef.current) {
          controllerRef.current = null;
          updateState("idle");
        }
      }
    },
    [stop, updateState],
  );

  const preload = useCallback(async () => {
    stop();
    const operationId = operationIdRef.current;
    const controller = new AbortController();
    controllerRef.current = controller;
    setError(null);
    setNotice(null);

    let generated = 0;
    let alreadyCached = 0;
    try {
      for (const [index, speechText] of preloadTexts.entries()) {
        if (controller.signal.aborted) return;
        setPreloadProgress(`ఆడియో ${index + 1}/${preloadTexts.length} సిద్ధమవుతోంది`);
        const result = await cacheGrandmaSpeech(speechText, controller.signal, updateState);
        if (result.cached) alreadyCached += 1;
        else generated += 1;
        if (result.cacheWarning) setNotice(result.cacheWarning);
      }
      if (operationId === operationIdRef.current) {
        setPreloadProgress(`${generated} కొత్తవి, ${alreadyCached} క్యాష్‌లో ఉన్నాయి`);
      }
    } catch (caught) {
      if (!controller.signal.aborted && operationId === operationIdRef.current) {
        setError(caught instanceof Error ? caught.message : "క్విజ్ ఆడియోను సిద్ధం చేయలేకపోయాం.");
        setPreloadProgress(null);
      }
    } finally {
      if (operationId === operationIdRef.current) {
        controllerRef.current = null;
        updateState("idle");
      }
    }
  }, [preloadTexts, stop, updateState]);

  useImperativeHandle(ref, () => ({ speak, stop }), [speak, stop]);

  const busy = state !== "idle";
  const status =
    state === "loading"
      ? "అమ్మమ్మ గొంతు సిద్ధమవుతోంది"
      : state === "playing"
        ? "అమ్మమ్మ మాట్లాడుతోంది"
        : state === "caching"
          ? "క్విజ్ ఆడియో సిద్ధమవుతోంది"
          : "అమ్మమ్మ సిద్ధం";

  return (
    <div
      className={`flex flex-col gap-1 text-snow ${className}`}
      role="group"
      aria-label="అమ్మమ్మ వాయిస్ నియంత్రణలు"
    >
      <div className="flex min-w-0 items-center justify-between gap-1.5">
        <span className="flex min-w-0 items-center gap-1 truncate text-[11px] font-semibold">
          {busy ? (
            <LoaderCircle className="size-4 shrink-0 animate-spin" />
          ) : (
            <Volume2 className="size-4 shrink-0 text-sun" />
          )}
          <span className="truncate">{status}</span>
        </span>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => void speak(GRANDMA_TEST_GREETING)}
            disabled={disabled || busy}
            className="rounded-full bg-sun px-2 py-1 text-[10px] font-bold text-ink disabled:opacity-50"
            aria-label="అమ్మమ్మ వాయిస్ పరీక్షించు"
            title="అమ్మమ్మ తెలుగు వాయిస్‌ను పరీక్షించు"
          >
            పరీక్ష
          </button>
          <button
            type="button"
            onClick={() => void speak(text)}
            disabled={disabled || busy || !text}
            className="grid size-7 place-items-center rounded-full bg-snow/15 text-snow disabled:opacity-40"
            aria-label="చివరిగా మాట్లాడినదాన్ని మళ్లీ విను"
            title="మళ్లీ వినండి"
          >
            <RotateCcw className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={stop}
            disabled={!busy}
            className="grid size-7 place-items-center rounded-full bg-snow/15 text-snow disabled:opacity-40"
            aria-label="అమ్మమ్మ మాట ఆపు"
            title="ఆపండి"
          >
            <Square className="size-3" />
          </button>
          <button
            type="button"
            onClick={() => void preload()}
            disabled={disabled || busy || preloadTexts.length === 0}
            className="flex h-7 items-center gap-1 rounded-full bg-snow/15 px-2 text-[10px] font-semibold text-snow disabled:opacity-40"
            aria-label={`క్విజ్ ఆడియో ముందుగా క్యాష్ చేయండి; గరిష్ఠంగా ${preloadTexts.length} కొత్త ఆడియోలు`}
            title="క్యాష్‌లో లేని ఆడియోకు క్రెడిట్‌లు ఖర్చవుతాయి; ఉన్న క్లిప్‌లను మళ్లీ వాడతాం."
          >
            <Download className="size-3" />
            క్యాష్
          </button>
        </div>
      </div>

      {preloadProgress && (
        <p className="truncate text-[10px] leading-tight text-snow/80" role="status">
          {preloadProgress}
        </p>
      )}
      {error && (
        <p className="line-clamp-2 text-[10px] leading-tight text-sun" role="alert">
          {error}
        </p>
      )}
      {notice && !error && (
        <p className="line-clamp-2 text-[10px] leading-tight text-snow/80" role="status">
          {notice}
        </p>
      )}
    </div>
  );
});
