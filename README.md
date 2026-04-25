# ❄️ Snow AI

![Version](https://img.shields.io/badge/version-0.1.0-blue) ![Next.js](https://img.shields.io/badge/Next.js-16-black) ![License](https://img.shields.io/badge/license-Private-red) ![Status](https://img.shields.io/badge/status-Active-brightgreen)

> A personal AI assistant that chats, writes code, and generates images — built with Next.js, Groq, and Together AI.

Snow AI is a full-stack AI chat application created by **Sowale Daniel (Danny Snow)**. It supports multi-turn conversations powered by the **Llama 3.3 70B** model via Groq, and on-demand image generation using **FLUX.1** via Together AI. Conversations are persisted in the browser across sessions.

---

## ✨ Features

- 💬 **AI Chat** — Multi-turn conversations with Llama 3.3 70B via Groq's ultra-fast inference
- 🖼️ **Image Generation** — Generate 512×512 images from text prompts using FLUX.1-schnell (Together AI)
- 🗂️ **Chat History** — Multiple conversations saved and restored from localStorage
- 📝 **Markdown Rendering** — Responses render with full Markdown, including syntax-highlighted code blocks
- ⚡ **Streaming-ready** — Clean API route architecture built for Next.js App Router

---

## 🛠️ Tech Stack

| Layer       | Technology                        | Purpose                          |
|-------------|-----------------------------------|----------------------------------|
| Framework   | Next.js 16 (App Router)           | Routing, SSR, API routes         |
| Language    | TypeScript 5                      | Type safety across the app       |
| UI          | React 19                          | Component rendering              |
| Styling     | Tailwind CSS v4                   | Utility-first styling            |
| AI (Chat)   | Groq SDK + Llama 3.3 70B          | Fast LLM inference               |
| AI (Images) | Together AI + FLUX.1-schnell-Free | Text-to-image generation         |
| Icons       | Lucide React                      | UI icons                         |
| Markdown    | react-markdown + react-syntax-highlighter | Message rendering      |
| Storage     | Browser localStorage              | Conversation persistence         |

---

## 📸 Screenshots

> Drop your screenshots into a `/screenshots` folder and update these paths.

```
screenshots/
├── chat-view.png
└── image-gen.png
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A [Groq API key](https://console.groq.com) (free tier available)
- A [Together AI API key](https://api.together.xyz) (free tier available)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/snow-ai.git
cd snow-ai

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Then edit .env.local and fill in your API keys

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Environment Variables

Create a `.env.local` file in the project root:

| Variable           | Required | Purpose                                   | Example              |
|--------------------|----------|-------------------------------------------|----------------------|
| `GROQ_API_KEY`     | ✅ Yes   | Authenticates requests to the Groq API   | `gsk_xxxxxxxxxxxx`   |
| `TOGETHER_API_KEY` | ✅ Yes   | Authenticates requests to Together AI    | `xxxxxxxxxxxxxxxxxxxx` |

> ⚠️ **Never commit your `.env.local` file.** It is already included in `.gitignore`.

---

## 📜 Scripts

| Command          | Description                        |
|------------------|------------------------------------|
| `npm run dev`    | Start the development server       |
| `npm run build`  | Build the app for production       |
| `npm run start`  | Run the production build locally   |
| `npm run lint`   | Run ESLint on all source files     |

---

## 📁 Project Structure

```
snow-ai/
│
├── app/
│   ├── api/
│   │   ├── chat/route.ts         → POST /api/chat — sends messages to Groq
│   │   └── image/route.ts        → POST /api/image — generates images via Together AI
│   ├── globals.css               → Global styles
│   ├── layout.tsx                → Root layout (fonts, metadata)
│   └── page.tsx                  → Entry point — renders <ChatContainer />
│
├── components/
│   ├── chat/
│   │   ├── ChatContainer.tsx     → Main chat shell, holds sidebar + message area
│   │   ├── ChatHeader.tsx        → Top bar with model info and actions
│   │   ├── ChatInput.tsx         → Message input with image-gen toggle
│   │   ├── ChatSidebar.tsx       → Conversation list panel
│   │   └── MessageBubble.tsx     → Individual message display (user or AI)
│   └── ui/
│       ├── CodeBlock.tsx         → Syntax-highlighted code blocks
│       ├── ImagePreview.tsx      → Renders generated images in the chat
│       ├── LoadingDots.tsx       → Animated typing indicator
│       └── MarkdownRenderer.tsx  → Parses and renders Markdown responses
│
├── hooks/
│   ├── useChat.ts                → Manages sending messages and API calls
│   └── useChatHistory.ts         → Loads/saves conversations to localStorage
│
├── services/
│   ├── gemini.ts                 → Groq client + system prompt configuration
│   └── imageGen.ts               → Together AI image generation client
│
├── types/
│   └── chat.ts                   → Message and Conversation TypeScript interfaces
│
├── utils/
│   └── helpers.ts                → Shared utility functions
│
├── public/                       → Static assets (logo, icons)
├── .env.example                  → Template for required environment variables
└── package.json                  → Dependencies and scripts
```

---

## ☁️ Deployment

### Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Set `GROQ_API_KEY` and `TOGETHER_API_KEY` in your Vercel project's **Environment Variables** settings before deploying.

### Deploy to Netlify

```bash
npm run build
# Upload the .next folder or connect via Netlify's GitHub integration
```

---

## 🗺️ Roadmap

- [x] Multi-turn AI chat with Llama 3.3 70B
- [x] AI image generation with FLUX.1
- [x] Persistent conversation history
- [x] Markdown + code block rendering
- [ ] Streaming responses
- [ ] Export conversations
- [ ] Model selector (switch between Groq models)

---

## 📄 License

Private — all rights reserved by Sowale Daniel.

---

## 📬 Contact

**Sowale Daniel (Danny Snow)** · [GitHub](https://github.com/your-username)
