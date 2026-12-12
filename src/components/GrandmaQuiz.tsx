import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Clock3, Heart, Medal, RotateCcw, X } from "lucide-react";

import { useQuizCountdown } from "@/hooks/use-quiz-countdown";
import {
  getGrandmaAnswerSpeech,
  getGrandmaQuestionSpeech,
  grandmaGreeting,
  grandmaQuizPreloadTexts,
  grandmaQuizQuestions,
} from "@/lib/grandma-quiz-data";
import type { GrandmaVoiceState } from "@/lib/grandma-voice";

import { GrandmaVoice, type GrandmaVoiceHandle } from "./GrandmaVoice";

const QUESTION_SECONDS = 10;
const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

type QuizPhase =
  "ready" | "greeting" | "speaking-question" | "answering" | "revealing" | "complete";

function makeQuestionSpeech(questionIndex: number): string {
  return getGrandmaQuestionSpeech(getQuestion(questionIndex), questionIndex);
}

function getQuestion(index: number) {
  const question = grandmaQuizQuestions[index];
  if (!question) throw new RangeError(`Quiz question ${index + 1} does not exist.`);
  return question;
}

export function GrandmaQuiz() {
  const [phase, setPhase] = useState<QuizPhase>("ready");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [speechState, setSpeechState] = useState<GrandmaVoiceState>("idle");
  const [lastSpokenText, setLastSpokenText] = useState(grandmaGreeting);
  const [isBlinking, setIsBlinking] = useState(false);
  const runIdRef = useRef(0);
  const voiceRef = useRef<GrandmaVoiceHandle>(null);
  const nextQuestionTimerRef = useRef<number | null>(null);
  const question = getQuestion(questionIndex);
  const totalQuestions = grandmaQuizQuestions.length;

  const say = useCallback(async (text: string, runId: number) => {
    if (runId !== runIdRef.current) return;
    setLastSpokenText(text);
    await voiceRef.current?.speak(text);
  }, []);

  const askQuestion = useCallback(
    async (index: number, runId: number) => {
      setPhase("speaking-question");
      await say(makeQuestionSpeech(index), runId);
      if (runId === runIdRef.current) setPhase("answering");
    },
    [say],
  );

  const startQuiz = useCallback(() => {
    runIdRef.current += 1;
    const runId = runIdRef.current;
    voiceRef.current?.stop();
    if (nextQuestionTimerRef.current !== null) {
      window.clearTimeout(nextQuestionTimerRef.current);
      nextQuestionTimerRef.current = null;
    }

    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setPhase("greeting");

    void (async () => {
      await say(grandmaGreeting, runId);
      if (runId !== runIdRef.current) return;
      await askQuestion(0, runId);
    })();
  }, [askQuestion, say]);

  const revealAnswer = useCallback(() => {
    if (phase !== "answering") return;

    const currentQuestion = getQuestion(questionIndex);
    const isCorrect = selectedAnswer === currentQuestion.correctIndex;
    const updatedScore = score + (isCorrect ? 1 : 0);
    const runId = runIdRef.current;
    setPhase("revealing");
    if (isCorrect) setScore(updatedScore);

    const feedback = getGrandmaAnswerSpeech(currentQuestion, isCorrect);

    void (async () => {
      await say(feedback, runId);
      if (runId !== runIdRef.current) return;

      nextQuestionTimerRef.current = window.setTimeout(() => {
        nextQuestionTimerRef.current = null;
        if (runId !== runIdRef.current) return;

        const nextIndex = questionIndex + 1;
        if (nextIndex >= totalQuestions) {
          setPhase("complete");
          void say(
            `క్విజ్ పూర్తయింది బంగారూ! ${totalQuestions} ప్రశ్నలకు గాను ${updatedScore} సరైన సమాధానాలు చెప్పావు. చాలా సంతోషం!`,
            runId,
          );
          return;
        }

        setQuestionIndex(nextIndex);
        setSelectedAnswer(null);
        void askQuestion(nextIndex, runId);
      }, 1400);
    })();
  }, [askQuestion, phase, questionIndex, score, selectedAnswer, say, totalQuestions]);

  const secondsLeft = useQuizCountdown(
    phase === "answering",
    questionIndex,
    QUESTION_SECONDS,
    revealAnswer,
  );

  useEffect(
    () => () => {
      runIdRef.current += 1;
      voiceRef.current?.stop();
      if (nextQuestionTimerRef.current !== null) {
        window.clearTimeout(nextQuestionTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    let blinkTimer: number;
    let openEyesTimer: number;
    let active = true;

    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(
        () => {
          if (!active) return;
          setIsBlinking(true);
          openEyesTimer = window.setTimeout(() => {
            setIsBlinking(false);
            scheduleBlink();
          }, 140);
        },
        2600 + Math.random() * 2200,
      );
    };

    scheduleBlink();
    return () => {
      active = false;
      window.clearTimeout(blinkTimer);
      window.clearTimeout(openEyesTimer);
    };
  }, []);

  const isTalking = speechState === "playing";
  const speechBusy = speechState !== "idle";
  const isFinished = phase === "complete";
  const avatarGesture = isTalking
    ? phase === "speaking-question"
      ? "grandma-asking"
      : phase === "revealing"
        ? "grandma-explaining"
        : "grandma-speaking"
    : "";
  const progress = isFinished ? 100 : ((questionIndex + 1) / totalQuestions) * 100;

  function chooseAnswer(answerIndex: number) {
    if (phase !== "answering" || selectedAnswer !== null) return;
    setSelectedAnswer(answerIndex);
  }

  function optionStyle(optionIndex: number) {
    if (phase === "revealing" || phase === "complete") {
      if (optionIndex === question.correctIndex) return "border-mint bg-mint-light text-ink";
      if (optionIndex === selectedAnswer) return "border-candy bg-candy/15 text-ink";
      return "border-border bg-snow/80 text-ink/65";
    }

    if (selectedAnswer === optionIndex) {
      return "border-sun bg-sun/25 text-ink shadow-[0_0_0_2px_var(--sun)]";
    }

    return "border-border bg-snow/85 text-ink hover:border-sun hover:bg-sun/10";
  }

  return (
    <main
      lang="te"
      className="grandma-quiz-page mx-auto flex min-h-[calc(100svh-9.5rem)] max-w-7xl flex-col gap-2 bg-cream px-3 py-2 sm:gap-3 sm:px-5 sm:py-3 lg:min-h-screen lg:gap-4 lg:px-8 lg:py-7 lg:pt-28"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-grape">
            <Heart className="size-4 fill-candy text-candy" />
            అమ్మమ్మతో నేర్చుకుందాం
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
            తెలుగు సరదా క్విజ్
          </h1>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-snow px-3 py-2 shadow-soft">
          <Medal className="size-5 text-sun-deep" />
          <span className="font-display text-sm font-bold text-ink sm:text-base">
            <span className="hidden sm:inline">స్కోరు </span>
            {score}/{totalQuestions}
          </span>
        </div>
      </header>

      <div className="grid gap-2 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(280px,0.82fr)_minmax(0,1.18fr)] lg:gap-5">
        <section
          aria-label="అమ్మమ్మ"
          className="grandma-portrait relative h-[150px] overflow-hidden rounded-[26px] border-4 border-snow bg-mint-light shadow-soft sm:h-[190px] lg:h-auto lg:min-h-0"
        >
          <div className={`grandma-avatar-stage ${avatarGesture}`}>
            <img
              src="/images/grandmother.png"
              alt="నవ్వుతూ కూర్చున్న అమ్మమ్మ"
              width={1536}
              height={1024}
              className="h-full w-full object-cover object-[center_24%]"
            />
            <div className="grandma-face-animation" aria-hidden="true">
              <span
                className={`grandma-eyelid grandma-eyelid-left${isBlinking ? " is-blinking" : ""}`}
              />
              <span
                className={`grandma-eyelid grandma-eyelid-right${isBlinking ? " is-blinking" : ""}`}
              />
              {isTalking && (
                <span
                  className={`grandma-mouth${phase === "speaking-question" ? " grandma-mouth-question" : ""}`}
                >
                  <span />
                </span>
              )}
            </div>
          </div>
          <GrandmaVoice
            ref={voiceRef}
            text={lastSpokenText}
            preloadTexts={grandmaQuizPreloadTexts}
            disabled={phase !== "ready" && phase !== "complete"}
            onStateChange={setSpeechState}
            className="absolute inset-x-0 bottom-0 z-10 bg-ink/90 px-2 py-2 backdrop-blur-sm"
          />
        </section>

        <section className="flex min-h-0 flex-col rounded-[26px] border border-sun/50 bg-linear-to-br from-peach via-cream to-mint-light p-2 shadow-soft sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-xs font-bold text-grape sm:text-sm">
                ప్రశ్న {questionIndex + 1} / {totalQuestions}
              </p>
              <h2 className="mt-1 font-display text-base font-bold leading-snug text-ink sm:text-2xl">
                {question.question}
              </h2>
            </div>
            <div
              className={`grid size-11 shrink-0 place-items-center rounded-full border-4 border-snow font-display text-base font-bold shadow-soft sm:size-14 sm:text-lg ${phase === "answering" && secondsLeft <= 3 ? "bg-candy text-snow" : "bg-sun text-ink"}`}
              aria-live="polite"
              aria-label={phase === "answering" ? `${secondsLeft} సెకన్లు మిగిలాయి` : "10 సెకన్ల గడియారం"}
            >
              {phase === "answering" ? secondsLeft : phase === "revealing" ? <Check /> : "10"}
            </div>
          </div>

          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10 sm:mt-3"
            role="progressbar"
            aria-label="క్విజ్ పురోగతి"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-grape transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:mt-4 sm:gap-3">
            {question.options.map((option, optionIndex) => {
              const isSelected = selectedAnswer === optionIndex;
              const isCorrect = question.correctIndex === optionIndex;
              const reveal = phase === "revealing" || phase === "complete";

              return (
                <button
                  key={`${question.id}-${option}`}
                  type="button"
                  onClick={() => chooseAnswer(optionIndex)}
                  disabled={phase !== "answering" || selectedAnswer !== null}
                  aria-pressed={isSelected}
                  className={`flex min-h-10 items-center gap-1.5 rounded-2xl border-2 px-2 py-1.5 text-left font-display text-[13px] font-semibold leading-snug transition-all duration-200 disabled:cursor-default sm:min-h-14 sm:gap-3 sm:px-3 sm:py-2 sm:text-base ${optionStyle(optionIndex)}`}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full font-display text-[11px] font-bold sm:size-9 sm:text-xs ${reveal && isCorrect ? "bg-mint text-ink" : reveal && isSelected ? "bg-candy text-snow" : isSelected ? "bg-sun text-ink" : "bg-ink/8 text-ink"}`}
                  >
                    {reveal && isCorrect ? (
                      <Check className="size-4" />
                    ) : reveal && isSelected && !isCorrect ? (
                      <X className="size-4" />
                    ) : (
                      OPTION_LETTERS[optionIndex]
                    )}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-2 min-h-8 sm:mt-4 lg:flex-1">
            {phase === "ready" && (
              <p className="text-sm leading-relaxed text-ink/75">
                అమ్మమ్మ పలకరించి ప్రశ్నను చదివిన తర్వాత నీకు 10 సెకన్లు ఉంటాయి.
              </p>
            )}
            {phase === "greeting" && (
              <p className="rounded-2xl bg-snow/80 px-3 py-2 text-sm font-semibold text-ink">
                నమస్కారం బంగారూ! అమ్మమ్మ నీకు ప్రశ్నలు అడగబోతోంది.
              </p>
            )}
            {phase === "speaking-question" && (
              <p className="rounded-2xl bg-snow/80 px-3 py-2 text-sm font-semibold text-ink">
                ప్రశ్న, జవాబులు జాగ్రత్తగా విను. అవి వినిపించిన తర్వాత సమయం మొదలవుతుంది.
              </p>
            )}
            {phase === "answering" && (
              <p className="flex items-center gap-2 text-sm font-semibold text-ink/75">
                <Clock3 className="size-4 text-grape" />
                నీ సమాధానాన్ని ఎంచుకో బంగారూ!
              </p>
            )}
            {(phase === "revealing" || phase === "complete") && (
              <p className="rounded-2xl bg-snow/85 px-3 py-2 text-sm font-semibold leading-relaxed text-ink">
                {selectedAnswer === question.correctIndex ? "చాలా బాగా చెప్పావు!" : "పర్లేదు బంగారూ!"}{" "}
                {question.explanation}
                {phase === "revealing" && questionIndex < totalQuestions - 1
                  ? " తర్వాతి ప్రశ్న వస్తోంది…"
                  : ""}
              </p>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-2 sm:mt-3 sm:pt-3">
            <p className="text-xs text-ink/65">
              {phase === "answering"
                ? selectedAnswer === null
                  ? "ఒక సమాధానాన్ని ఎంచుకో"
                  : "సమాధానం ఎంచుకున్నావు — సమయం పూర్తయ్యాక ఫలితం"
                : phase === "revealing"
                  ? "అమ్మమ్మ వివరిస్తోంది…"
                  : phase === "complete"
                    ? "క్విజ్ పూర్తయింది!"
                    : speechBusy
                      ? "అమ్మమ్మ గొంతు సిద్ధమవుతోంది…"
                      : "మొత్తం ఆరు సరదా ప్రశ్నలు"}
            </p>

            {phase === "ready" ? (
              <button
                type="button"
                onClick={startQuiz}
                className="btn-toon h-10 gap-2 px-5 text-sm"
              >
                అమ్మమ్మతో ఆడదాం
                <Heart className="size-4 fill-current" />
              </button>
            ) : isFinished ? (
              <button
                type="button"
                onClick={startQuiz}
                className="btn-toon h-10 gap-2 px-5 text-sm"
              >
                మళ్లీ ఆడదాం
                <RotateCcw className="size-4" />
              </button>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
