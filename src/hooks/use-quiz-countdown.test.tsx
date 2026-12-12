import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useQuizCountdown } from "./use-quiz-countdown";

describe("useQuizCountdown", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("counts down for the full duration and expires only once", () => {
    vi.useFakeTimers();
    const onExpire = vi.fn();
    const { result, rerender } = renderHook(
      ({ active, resetKey }) => useQuizCountdown(active, resetKey, 10, onExpire),
      { initialProps: { active: false, resetKey: 0 } },
    );

    rerender({ active: true, resetKey: 0 });
    expect(result.current).toBe(10);

    act(() => vi.advanceTimersByTime(5_000));
    expect(result.current).toBe(5);

    act(() => vi.advanceTimersByTime(5_000));
    expect(result.current).toBe(0);
    expect(onExpire).toHaveBeenCalledTimes(1);

    act(() => vi.advanceTimersByTime(2_000));
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it("resets when a new question becomes active", () => {
    vi.useFakeTimers();
    const onExpire = vi.fn();
    const { result, rerender } = renderHook(
      ({ resetKey }) => useQuizCountdown(true, resetKey, 10, onExpire),
      { initialProps: { resetKey: 0 } },
    );

    act(() => vi.advanceTimersByTime(3_000));
    expect(result.current).toBe(7);

    rerender({ resetKey: 1 });
    expect(result.current).toBe(10);
  });
});
