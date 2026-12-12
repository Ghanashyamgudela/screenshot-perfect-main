export type GrandmaQuizQuestion = {
  id: string;
  question: string;
  options: readonly [string, string, string, string];
  correctIndex: number;
  explanation: string;
};

export const grandmaQuizQuestions: readonly GrandmaQuizQuestion[] = [
  {
    id: "sunrise",
    question: "సూర్యుడు ఏ దిశలో ఉదయిస్తాడు?",
    options: ["తూర్పు", "పడమర", "ఉత్తరం", "దక్షిణం"],
    correctIndex: 0,
    explanation: "సూర్యుడు తూర్పు దిశలో ఉదయిస్తున్నట్లు మనకు కనిపిస్తాడు.",
  },
  {
    id: "national-bird",
    question: "భారతదేశ జాతీయ పక్షి ఏది?",
    options: ["చిలుక", "నెమలి", "కాకి", "గువ్వ"],
    correctIndex: 1,
    explanation: "నెమలి మన భారతదేశ జాతీయ పక్షి.",
  },
  {
    id: "days-in-week",
    question: "ఒక వారంలో ఎన్ని రోజులు ఉంటాయి?",
    options: ["ఐదు", "ఆరు", "ఏడు", "ఎనిమిది"],
    correctIndex: 2,
    explanation: "సోమవారం నుంచి ఆదివారం వరకు ఒక వారంలో ఏడు రోజులు ఉంటాయి.",
  },
  {
    id: "heart",
    question: "మన గుండె ప్రధానంగా ఏ పని చేస్తుంది?",
    options: ["రక్తాన్ని పంపుతుంది", "ఆహారం జీర్ణం చేస్తుంది", "గాలిని వడపోస్తుంది", "ఎముకలను కదుపుతుంది"],
    correctIndex: 0,
    explanation: "గుండె రక్తాన్ని శరీరమంతా పంపించే ముఖ్యమైన అవయవం.",
  },
  {
    id: "water-freezing",
    question: "నీరు చల్లబడి మంచుగా మారే ప్రక్రియను ఏమంటారు?",
    options: ["మరుగుట", "ఆవిరి కావుట", "గడ్డకట్టుట", "కరిగిపోవుట"],
    correctIndex: 2,
    explanation: "నీరు గడ్డకట్టినప్పుడు ద్రవం నుంచి ఘనమైన మంచుగా మారుతుంది.",
  },
  {
    id: "daylight",
    question: "పగటిపూట మనకు వెలుతురు, వేడి ఇచ్చేది ఏది?",
    options: ["చంద్రుడు", "సూర్యుడు", "మేఘం", "నక్షత్రం"],
    correctIndex: 1,
    explanation: "సూర్యుడి కాంతి, వేడి వల్ల భూమిపై పగలు ఉంటుంది.",
  },
];

const TELUGU_ORDINALS = ["మొదటి", "రెండవ", "మూడవ", "నాలుగవ"] as const;

export const grandmaGreeting = "అమ్మా! మన క్విజ్ ఆటకు స్వాగతం. సిద్ధంగా ఉన్నావా?";

export function getGrandmaQuestionSpeech(question: GrandmaQuizQuestion, index: number): string {
  const choices = question.options
    .map((option, optionIndex) => `${TELUGU_ORDINALS[optionIndex]} జవాబు: ${option}`)
    .join(". ");
  return `ప్రశ్న ${index + 1}. ${question.question} ${choices}`;
}

export function getGrandmaAnswerSpeech(
  question: GrandmaQuizQuestion,
  answeredCorrectly: boolean,
): string {
  const answer = question.options[question.correctIndex];
  const response = answeredCorrectly ? "చాలా బాగా చెప్పావు బంగారూ!" : "పర్లేదు బంగారూ.";
  return `${response} సరైన సమాధానం ${answer}. ${question.explanation}`;
}

export const grandmaQuizPreloadTexts = [
  grandmaGreeting,
  ...grandmaQuizQuestions.flatMap((question, index) => [
    getGrandmaQuestionSpeech(question, index),
    getGrandmaAnswerSpeech(question, true),
    getGrandmaAnswerSpeech(question, false),
  ]),
];
