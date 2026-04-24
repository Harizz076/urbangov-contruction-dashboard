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
   Add your `VITE_CGI_BIN_URL` and SMTP credentials to `.env`.
   *Note: The mockup will run fine without real tokens. SMTP calls will be mocked if the URL or credentials are missing.*

3. **Run locally:**
   ```bash
   npm run dev
   ```
   The app is now **backend-free** (process-less) and uses a Python CGI script (`scripts/api.py`) for email notifications.

## Admin Panel (Hidden)
**Crucial:** Access the admin panel directly at **`/admin/x9k7`** — It is deliberately not linked from anywhere in the app to simulate an internal-only interface.
This dashboard lets you manually trigger mock events and track both Telegram and Email subscribers.

## Notification Setup

### Telegram (Optional)
To test live notifications:
1. Contact `@BotFather` on Telegram to create a bot and get a token.
2. In the UI, use the `Subscribe` feature with your Chat ID.

### Email Alerts & Demo (New)
To test live email delivery:
1. Provide valid SMTP credentials in `.env`.
2. Go to the **Subscribe** page and choose **Email Alerts**.
3. Use the demo OTP: **`7177`**.
4. Once verified, click **"Receive a Demo Alert Mail"** to receive a rich HTML alert.

## Architecture Constraints
This is specifically a **mockup**. All state is seeded from `src/data/mockData.js` into React contexts (`AlertContext`, `ProjectContext`, `SubscriberContext`). Refreshing the page wipes all "live" actions (e.g. creating alerts, mock subscribers).

Out of scope for this UI pass:
- Real Web Scraping Pipelines
- Persistent Databases (PostgreSQL/Redis)
- Authentication
- Real Deployment Workflows
