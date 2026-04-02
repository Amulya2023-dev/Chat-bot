# 🎯 HR GenAI Frontend (React)

A **React-based frontend UI** for interacting with the HR GenAI RAG chatbot.

This app allows users to:

* 💬 Ask HR policy-related questions
* 📄 View AI-generated answers
* 📌 See source documents used in responses
* ⚡ Connect seamlessly with FastAPI backend

---

# 🧱 Tech Stack

* **Frontend:** React (Vite or CRA)
* **HTTP Client:** Axios
* **UI:** HTML + CSS (or Tailwind / Material UI optional)
* **Backend API:** FastAPI (Python)
* **AI Backend:** RAG + Supabase + Ollama

---

# 📁 Project Structure

```
frontend/
│
├── src/
│   ├── api/
│   │   └── axios.js
│   │
│   ├── components/
│   │   ├── ChatBox.jsx
│   │   └── UploadDocument.jsx
│   │
│   ├── pages/
│   │   ├── ChatPage.jsx
│   │   └── LoginPage.jsx (optional)
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── package.json
└── README.md
```

---

# ⚙️ Setup Instructions

## 1. Create React app

Using Vite:

```bash
npm create vite@latest frontend
cd frontend
npm install
```

---

## 2. Install dependencies

```bash
npm install axios
```

---







# ▶️ Run the App

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

# 🔗 Backend Connection

Ensure backend is running:

```bash
uvicorn app.main:app --reload
```

Default API:

```
http://127.0.0.1:8000
```

---

# 🧠 How It Works

1. User enters question
2. React sends request to FastAPI
3. Backend:

   * retrieves relevant chunks (Supabase)
   * sends to LLM (Ollama)
4. Response returned to UI
5. UI displays:

   * answer
   * source documents

---

# 🎯 Summary

This frontend provides:

* simple chatbot UI
* API integration with FastAPI
* real-time HR policy responses
* source transparency

---

# 👨‍💻 Author

Built as part of HR GenAI RAG system using:

* React
* FastAPI
* Supabase
* Ollama

---
