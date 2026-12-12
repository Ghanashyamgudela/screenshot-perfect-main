import { createFileRoute } from "@tanstack/react-router";

import { GrandmaQuiz } from "@/components/GrandmaQuiz";

export const Route = createFileRoute("/grandma-quiz")({
  head: () => ({
    meta: [
      { title: "అమ్మమ్మతో తెలుగు క్విజ్ — Chinnari Kids World" },
      {
        name: "description",
        content: "అమ్మమ్మతో సరదాగా తెలుగు క్విజ్ ఆడుతూ కొత్త విషయాలు నేర్చుకోండి.",
      },
    ],
  }),
  component: GrandmaQuiz,
});
