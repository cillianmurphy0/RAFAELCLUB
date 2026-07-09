# AEON — cPanel Deployment & Configuration Guide

This guide explains how to configure your backend (webhooks, email, and admin password) once you have uploaded the `out/` folder to your cPanel `public_html`.

---

## 1. Setting up Environment Variables in cPanel

Because cPanel does not use `.env` files like Node.js does, all of your credentials and webhook URLs are stored in a single PHP file.

### How to configure:
1. Log into your **cPanel**.
2. Open the **File Manager**.
3. Navigate to `public_html/backend/`.
4. Right-click on **`config.php`** and select **Edit**.
5. You will see this code:
   ```php
   // Discord
   $DISCORD_WEBHOOK_URL = "";

   // Telegram #1
   $TELEGRAM_BOT_TOKEN = "";
   $TELEGRAM_CHAT_ID = "";

   // Telegram #2
   $TELEGRAM_BOT_TOKEN_2 = "";
   $TELEGRAM_CHAT_ID_2 = "";

   // Admin
   $ADMIN_PASSWORD = "";
   
   // Email (Resend)
   $RESEND_API_KEY = "";
   $RESEND_FROM_EMAIL = "AEON <orders@yourdomain.com>";
   ```
6. Paste your Discord URLs, Telegram tokens, and create a strong Admin password between the quotes.
7. Click **Save Changes** in the top right corner.

*(If you ever need to change a webhook in the future, you simply edit this file again.)*

---

## 2. Email Service Options (cPanel vs External)

You asked: *"Do I need SendGrid/Resend if I have cPanel webmail with my domain?"*

Here is how email works on shared hosting:

### Option A: Use an API Service like Resend (Current Setup - Recommended)
The code is currently set up to use **Resend** (an alternative to SendGrid). 
*   **Why use it?** When you send emails directly from a cPanel shared IP address, they almost always go straight to the customer's **Spam folder**. Services like Resend ensure 99% inbox deliverability. 
*   **Cost:** Resend is **100% free** for up to 3,000 emails per month.
*   **How to use:** 
    1. Sign up at resend.com.
    2. Add and verify your custom domain (e.g., `aeonprotocol.com`).
    3. Get your API Key and paste it into `config.php` along with your verified domain email.

### Option B: Use cPanel Webmail (Not Recommended)
If you buy a domain and set up an email address in cPanel (e.g., `info@yourdomain.com`), cPanel *can* send emails for free using the native PHP `mail()` function.
*   **The Catch:** Deliverability is usually very poor (spam folder), and you would need to rewrite the email sending logic inside `orders.php` and `admin.php` to use PHPMailer or the `mail()` function instead of the Resend API we built.
*   **Verdict:** Since Resend is free and guarantees your medical verifications actually reach the customer's inbox, **sticking with Resend is highly recommended.**

---

## 3. How to Customize Email Templates

Both the **Order Confirmation** and **Medical Verification** emails are hardcoded into the PHP scripts. If you need to change the wording or colors, here is where to find them:

### A. Order Confirmation Email (Sent on checkout)
1. Open cPanel File Manager.
2. Edit `public_html/backend/orders.php`.
3. Scroll down to **Line 161** to find `$html = <<<HTML`.
4. Everything below this line is the raw HTML for the email. You can safely change text like:
   * `"Your application has been received and is now under review."`
   * `"Our medical team will review your application within 24 hours."`

### B. Medical Verification Email (Sent via Admin Panel)
1. Open cPanel File Manager.
2. Edit `public_html/backend/admin.php`.
3. Scroll down to **Line 52** to find `$html = <<<HTML`.
4. Everything below this line is the raw HTML for the verification email.
5. **CRITICAL:** Around line 82, you will see the HTML for the "Complete Verification" button:
   ```html
   <a href="#" style="display:inline-block; ...">Complete Verification</a>
   ```
   **You MUST change `href="#"` to the actual URL of your medical questionnaire** (e.g., a Typeform link, Google Form, or a verification page on your site).

### Rules for editing email templates:
*   Do not delete variables inside curly braces like `{$orderData['orderId']}`. These are dynamic and inject the customer's actual data.
*   Email clients (Gmail, Outlook) do not support normal CSS stylesheets. All CSS styling must be **inline** (e.g., `<div style="color: #fff;">`).

---

## 4. Final Deployment Checklist

1. [ ] Upload contents of `out/` folder to `public_html/`
2. [ ] Edit `backend/config.php` and add your webhooks & Admin password
3. [ ] Sign up for Resend.com (free tier), verify your domain, and add API key to `config.php`
4. [ ] Edit `backend/admin.php` (Line 82) and paste the real URL for your medical questionnaire button
5. [ ] Go to `yourdomain.com`, place a test order
6. [ ] Go to `yourdomain.com/backend/admin.php`, log in, and click "Verify"
7. [ ] Check your Discord/Telegram and your Email Inbox to confirm everything arrived!
