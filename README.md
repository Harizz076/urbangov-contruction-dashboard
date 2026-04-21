# CivicWatch — Construction Project Monitor

A DB-free, black-and-white UI mockup for monitoring government construction projects. State is maintained entirely in-memory during the session.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   ```bash
   cp .env.example .env
   ```
   Add your Telegram bot token to `VITE_TELEGRAM_BOT_TOKEN` in `.env`.
   *Note: The mockup will run fine without a real token. The UI will gracefully skip the network call and display a success status.*

3. **Run locally:**
   ```bash
   npm run dev
   ```

## Admin Panel (Hidden)
**Crucial:** Access the admin panel directly at **`/admin/x9k7`** — It is deliberately not linked from anywhere in the app to simulate an internal-only interface.
This dashboard lets you manually trigger mock events and track mock subscribers.

## Telegram Setup (Optional)
To test live notifications:
1. Contact `@BotFather` on Telegram.
2. Send `/newbot`, follow prompts, and get the HTTP API token.
3. Chat with your bot (`@YourBotName`) to initialize.
4. Get your personal Chat ID from `@userinfobot`. 
5. In the UI, use the `Subscribe` feature with your real Chat ID.
6. Open `/admin/x9k7` to fire alerts!

## Architecture Constraints
This is specifically a **mockup**. All state is seeded from `src/data/mockData.js` into React contexts (`AlertContext`, `ProjectContext`, `SubscriberContext`). Refreshing the page wipes all "live" actions (e.g. creating alerts, mock subscribers).

Out of scope for this UI pass:
- Real Web Scraping Pipelines
- Persistent Databases (PostgreSQL/Redis)
- Authentication
- Real Deployment Workflows
