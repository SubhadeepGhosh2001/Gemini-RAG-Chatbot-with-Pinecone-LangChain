# 📚 RAG Chatbot with Gemini + Pinecone

A **Retrieval-Augmented Generation (RAG) chatbot** built using **LangChain, Google Gemini, and Pinecone**.
The system retrieves relevant documentation from a vector database and uses **Gemini LLM** to generate accurate answers.

This architecture prevents hallucination by ensuring answers are based only on retrieved context.

---

# 🚀 Features

* Vector search using **Pinecone**
* Embeddings generated with **Google Generative AI**
* Answer generation using **Gemini 2.5 Flash**
* **LangChain pipeline** for prompt chaining
* Context-aware responses from documentation
* Interactive CLI chatbot
* Prevents hallucinations by enforcing context-based answers

---

# 🧠 Architecture

The system follows a **Retrieval-Augmented Generation pipeline**.

```
User Question
      ↓
Generate Embedding
      ↓
Search Pinecone Vector DB
      ↓
Retrieve Relevant Documents
      ↓
Build Context
      ↓
Send Context + Question to Gemini
      ↓
Return Answer
```

This allows the model to answer questions using **external knowledge instead of relying only on training data**.

---

# 📦 Tech Stack

* **Node.js**
* **LangChain**
* **Google Gemini API**
* **Pinecone Vector Database**
* **readline-sync (CLI interaction)**
* **dotenv**

---

# 📁 Project Structure

```
rag-chatbot/
│
├── index.js
├── .env
├── package.json
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env` file in the root directory.

```
GOOGLE_API_KEY=your_google_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX_NAME=your_index_name
```

---

# 🛠 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/rag-chatbot.git
cd rag-chatbot
```

Install dependencies

```bash
npm install
```

Dependencies include:

```
@langchain/google-genai
@pinecone-database/pinecone
@langchain/core
dotenv
readline-sync
```

---

# ▶️ Running the Chatbot

Start the application

```bash
node index.js
```

Example interaction:

```
Enter your question: What is Redis?

Assistant:
Redis is an in-memory key-value data store used as a database, cache, and message broker.
```

---

# 🧩 How It Works

### 1️⃣ Embedding Generation

User queries are converted into vectors using:

```
text-embedding-004
```

---

### 2️⃣ Vector Search

The query vector is used to search Pinecone for the **most relevant documents**.

```
topK = 10
```

---

### 3️⃣ Context Construction

Relevant documents are merged into a **context block**:

```
doc1
---
doc2
---
doc3
```

---

### 4️⃣ LLM Response Generation

The context and user question are sent to **Gemini 2.5 Flash** using a prompt template.

The model is instructed to:

* Only answer using provided context
* Avoid hallucinations
* Be concise

---

# 🧪 Example Prompt Template

```
Context: {context}

Question: {question}

Instructions:
- Answer only from context
- If unknown say "I don't know"
- Keep answer concise
```

---

# 📈 Future Improvements

Possible enhancements:

* Conversation memory
* Streaming responses
* Hybrid search (vector + keyword)
* Reranking models
* Document chunking
* Web interface (React / Next.js)

---

# 🎯 Use Cases

* Documentation assistants
* Developer support bots
* Knowledge base search
* Internal company chatbots
* Customer support automation

---

# 📜 License

MIT License

---
