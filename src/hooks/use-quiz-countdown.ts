import { useEffect, useRef, useState } from "react";

export function useQuizCountdown(
  active: boolean,
  resetKey: number,
  duration: number,
  onExpire: () => void,
) {
  const [secondsLeft, setSecondsLeft] = useState(duration);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    setSecondsLeft(duration);
    if (!active) return;

    const deadline = Date.now() + duration * 1000;
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsLeft(remaining);

      if (remaining === 0) {
        window.clearInterval(interval);
        onExpireRef.current();
      }
    }, 200);

    return () => window.clearInterval(interval);
  }, [active, resetKey, duration]);

  return secondsLeft;
}
