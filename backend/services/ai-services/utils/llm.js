import { ChatOpenRouter } from "@langchain/openrouter";
import "dotenv/config";

const llm = new ChatOpenRouter({
  model: "meta/muse-ember-1.1:free",
  apiKey: process.env.OPENROUTER_API_KEY,
  temperature: 0,
  maxTokens: 10000,
});

export default llm;


// Meta Muse Ember 1.1	meta/muse-ember-1.1:free	1.05M	High-volume coding subtasks and repetitive agent tool loops
// Google Gemma 4 26B A4B	google/gemma-4-26b-a4b:free	262K	Native function calling, structured outputs, and reasoning with a large context window
// NVIDIA Nemotron 3 Ultra