# Fitness Coach AI

A Next.js web application that provides an AI-powered fitness coaching experience. Chat with your personal AI coach for advice on strength training, nutrition, mobility, and HIIT workouts.

## Features

- Real-time chat interface with AI fitness coach
- Session-based conversation memory
- Dark mode support
- Mobile-responsive design
- Integration with n8n workflow backend

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Backend**: n8n webhook workflow with AI agent

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- n8n instance with Fitness Coach workflow

### Installation

1. Clone the repository:
```bash
git clone https://github.com/arbaz-surti/fitness-coach-ai-app.git
cd fitness-coach-ai-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```bash
cp .env.example .env.local
```

4. Update the environment variables in `.env.local`:
```
N8N_WEBHOOK_URL=https://your-n8n-instance.app.n8n.cloud/webhook/fitness-coach
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This app is designed to be deployed on Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Add `N8N_WEBHOOK_URL` environment variable in Vercel dashboard
4. Deploy

## Environment Variables

| Variable | Description |
|----------|-------------|
| `N8N_WEBHOOK_URL` | The webhook URL for your n8n Fitness Coach workflow |

## License

MIT
