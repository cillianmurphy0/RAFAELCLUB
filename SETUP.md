# AEON — Environment Setup Guide

This file documents all the environment variables required for the AEON platform.  
Create a `.env.local` file in the project root and paste the template below.

---

## Quick Start

1. Copy the template below into a new file called `.env.local` in the project root
2. Fill in your actual values
3. Restart the dev server (`npm run dev`)

---

## `.env.local` Template

```env
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# AEON Protocol — Environment Variables
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# ─── Discord Webhook ────────────────────────────
# Used to send order notifications to a Discord channel.
# Get this from: Discord Server → Channel Settings → Integrations → Webhooks → New Webhook → Copy URL
DISCORD_WEBHOOK_URL=

# ─── Telegram Webhook #1 (Primary) ─────────────
# Primary Telegram notification channel.
# Bot Token:  Message @BotFather on Telegram → /newbot → copy the token
# Chat ID:    Add bot to group → send a message → visit https://api.telegram.org/bot<TOKEN>/getUpdates → find chat.id
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=

# ─── Telegram Webhook #2 (Backup) ──────────────
# Secondary/backup Telegram channel. Same setup as above, different bot/group.
TELEGRAM_BOT_TOKEN_2=
TELEGRAM_CHAT_ID_2=

# ─── Admin Panel ────────────────────────────────
# Password to access the admin dashboard at /admin
# Choose a strong password — this protects access to all order data.
ADMIN_PASSWORD=

# ─── Email (Resend) ─────────────────────────────
# Used to send order confirmation and verification emails.
# 1. Sign up at https://resend.com (free tier: 100 emails/day)
# 2. Go to API Keys → Create API Key → copy it here
# 3. For custom "from" address, add & verify your domain in Resend dashboard
#    (otherwise use the default test sender below)
RESEND_API_KEY=
RESEND_FROM_EMAIL=AEON <onboarding@resend.dev>
```

---

## Setup Instructions by Service

### 1. Discord Webhook
1. Open your Discord server
2. Go to the channel where you want order notifications
3. Click ⚙️ **Edit Channel** → **Integrations** → **Webhooks**
4. Click **New Webhook**, name it "AEON Orders"
5. Click **Copy Webhook URL**
6. Paste it as `DISCORD_WEBHOOK_URL`

### 2. Telegram Bots (×2)
Repeat these steps for both the primary and backup bot:

1. Open Telegram and search for **@BotFather**
2. Send `/newbot` and follow the prompts
3. Copy the **bot token** → paste as `TELEGRAM_BOT_TOKEN` (or `_2`)
4. Create a group/channel and add your bot to it
5. Send any message in the group
6. Visit: `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
7. Find the `"chat": { "id": ... }` value → paste as `TELEGRAM_CHAT_ID` (or `_2`)

> **Tip:** The chat ID for groups is usually a negative number (e.g., `-1001234567890`)

### 3. Admin Panel
1. Pick a strong password
2. Set it as `ADMIN_PASSWORD`
3. Access the admin panel at: `https://yourdomain.com/admin`
4. The admin panel is hidden from search engines (noindex/nofollow)

### 4. Email (Resend)
1. Go to [resend.com](https://resend.com) and create a free account
2. Navigate to **API Keys** → **Create API Key**
3. Copy the key (starts with `re_`) → paste as `RESEND_API_KEY`
4. **Optional:** To send from your own domain (e.g., `orders@aeonprotocol.com`):
   - Go to **Domains** → **Add Domain**
   - Add the DNS records Resend provides
   - Once verified, update `RESEND_FROM_EMAIL` to `AEON <orders@yourdomain.com>`
5. Without a custom domain, emails will send from `onboarding@resend.dev` (Resend's test sender)

---

## For Vercel Production Deployment

All these same variables need to be added in the Vercel dashboard:

1. Go to your project on [vercel.com](https://vercel.com)
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable above for the **Production** environment
4. Redeploy for changes to take effect

---

## What Each Webhook Does

| Channel | Purpose | When |
|---------|---------|------|
| Discord | Order notification with rich embed | On every new order |
| Telegram #1 | Primary order notification | On every new order |
| Telegram #2 | Backup/secondary notification | On every new order |
| Email (Confirmation) | "Thank you" email to customer | On every new order |
| Email (Verification) | Medical verification email | When admin clicks "Verify" |

> **Note:** All webhooks are optional. If a webhook isn't configured, it will be skipped gracefully — orders still process and other webhooks still fire.
