# Artisan AI

An AI-powered design agent that helps users brainstorm, iterate, and generate visual design concepts through a conversational interface.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bedigisure/ai-design-agent)

Artisan AI is a sophisticated web application that acts as a personal AI design collaborator. It provides an intuitive, chat-based interface where users can describe their design needs—from logos and color palettes to UI mockups and illustrations. The AI agent, powered by Cloudflare's serverless infrastructure, engages in a creative dialogue, asks clarifying questions, and generates visual ideas in real-time. The core experience is centered around a seamless, interactive conversation that feels like collaborating with a human designer.

## ✨ Key Features

- **Conversational Design:** Interact with an AI designer using natural language to brainstorm and iterate on ideas.
- **Real-time Visual Generation:** See your concepts come to life on a visual canvas as the AI generates designs based on your prompts.
- **Persistent Sessions:** Conversations are automatically saved. You can name, revisit, or delete design sessions from the sidebar.
- **Serverless Architecture:** Built on a robust, scalable backend using Cloudflare Workers, Durable Objects, and AI Gateway.
- **Fully Responsive:** A seamless and intuitive experience across desktop, tablet, and mobile devices.
- **Illustrative & Whimsical UI:** A beautiful, custom-styled interface that makes the creative process enjoyable and inspiring.

## 🚀 Technology Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Zustand
- **Backend:** Cloudflare Workers, Hono
- **State Management:** Cloudflare Durable Objects
- **AI:** Cloudflare AI Gateway

## 🏁 Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine.
- A [Cloudflare account](https://dash.cloudflare.com/sign-up).
- The [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) authenticated with your Cloudflare account.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/artisan-ai.git
    cd artisan-ai
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Configure Environment Variables:**
    Create a `.dev.vars` file in the root of the project for local development. You will need to populate it with your Cloudflare AI Gateway credentials.

    ```ini
    # .dev.vars

    # Required: Your Cloudflare AI Gateway URL
    CF_AI_BASE_URL="https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY_ID/openai"

    # Required: Your Cloudflare API Key for the AI Gateway
    CF_AI_API_KEY="your-cloudflare-api-key"

    # Optional: API key for web search functionality
    SERPAPI_KEY="your-serpapi-key"
    ```

## 🛠️ Development

To start the development server, which includes both the Vite frontend and the Wrangler server for the backend worker, run:

```bash
bun dev
```

This will start the frontend application, typically available at `http://localhost:3000`. The backend worker API will also be running locally, and the frontend is configured to proxy API requests to it.

## 🚀 Deployment

This project is designed for easy deployment to Cloudflare Pages.

1.  **Build the project:**
    ```bash
    bun run build
    ```

2.  **Deploy to Cloudflare:**
    ```bash
    bun run deploy
    ```

    Wrangler will guide you through the deployment process. After deploying, you need to configure your environment variables in the Cloudflare dashboard under your project's **Settings > Functions > Environment variables**.

    Alternatively, deploy directly from your GitHub repository:

    [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bedigisure/ai-design-agent)

## 📂 Project Structure

-   `src/`: Contains all the frontend React application code, including pages, components, hooks, and utility functions.
-   `worker/`: Contains the backend Cloudflare Worker code, including the Hono router, Durable Object classes (`ChatAgent`, `AppController`), and AI integration logic.
-   `wrangler.jsonc`: Configuration file for the Cloudflare Worker, including bindings and build settings.
-   `tailwind.config.js`: Configuration for Tailwind CSS.
-   `vite.config.ts`: Configuration for the Vite development server and build process.

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.