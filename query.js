import readlineSync from "readline-sync";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Pinecone } from "@pinecone-database/pinecone";
import * as dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";

dotenv.config();

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: process.env.GOOGLE_API_KEY,
  temperature: 0.3,
});

const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "text-embedding-004",
  apiKey: process.env.GOOGLE_API_KEY,
});

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

const promptTemplate = PromptTemplate.fromTemplate(`
You are a helpful assistant answering questions based on documentation.

Context:
{context}

Question:
{question}

Instructions:
- Answer only from the context
- If unknown say "I don't know"
- Be concise
- Use code examples if available

Answer:
`);

const chain = RunnableSequence.from([
  promptTemplate,
  model,
  new StringOutputParser(),
]);

async function chatting(question) {

  // Create embedding
  const queryVector = await embeddings.embedQuery(question);

  //  Search Pinecone
  const searchResults = await pineconeIndex.query({
    vector: queryVector,
    topK: 10,
    includeMetadata: true,
  });

  //  Build context
  const context = searchResults.matches
    .map((match) => match.metadata.text)
    .join("\n\n---\n\n");

  //  Call LLM
  const response = await chain.invoke({
    context,
    question,
  });

  console.log("\nAssistant:", response, "\n");
}

async function query() {
  while (true) {
    const userQuestion = readlineSync.question("Enter your question: ");
    await chatting(userQuestion);
  }
}

query();