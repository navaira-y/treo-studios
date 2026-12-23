# Treo Studios — Email & Calendar Setup (do this with the treo Gmail account)

The site now sends real email from the contact form via `/api/contact` (Vercel serverless function).
You only need to do these steps once. Total time: ~10 minutes.

---

## Part 1 — Gmail SMTP (so form emails actually send)

The form sends **two** emails per enquiry:
1. **Notification to you** at `treostudios@gmail.com` (with Reply-To set to the visitor, so you just hit Reply)
2. **Confirmation to the visitor** ("Thanks — we got your message")

Gmail requires an **App Password** (not your normal password) for this.

### Step 1: Turn on 2-Step Verification
1. Go to https://myaccount.google.com/signinoptions/two-step-verification
2. Sign in as `treostudios@gmail.com` if prompted
3. Turn **ON** 2-Step Verification and follow the prompts

### Step 2: Create an App Password
1. Go to https://myaccount.google.com/apppasswords
2. Type a name like `Treo Studios Website` → **Create**
3. Google shows a **16-character code** (e.g. `abcd efgh ijkl mnop`) — copy it now, you will not see it again

### Step 3: Add env vars in Vercel
1. Vercel Dashboard → your project → **Settings → Environment Variables**
2. Add these (Production + Preview + Development):

| Name | Value |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | `treostudios@gmail.com` |
| `SMTP_PASS` | *(the 16-char App Password, no spaces)* |
| `MAIL_FROM` | `Treo Studios <treostudios@gmail.com>` |
| `MAIL_TO` | `treostudios@gmail.com` |

3. **Deployments → Redeploy** (env vars only apply to new deployments)

### Step 4: Test it
1. Visit `https://treo-studios.com/api/health` — you should see `{"ok":true,"mailConfigured":true}`
2. Submit the contact form with your own email — check **both** inboxes (yours + the test address). Check spam on first send.

> If `mailConfigured` is `false`, an env var is missing or misspelled. Re-check Step 3.

---

## Part 2 — Calendar (Book a free intro call)

Pick **one** option. Both are free with your Gmail account.

### Option A — Google Calendar Appointment Schedule (recommended, no extra account)
1. Go to https://calendar.google.com/calendar/app/schedule
2. Sign in as `treostudios@gmail.com`
3. Click **Create appointment schedule** → name it `Treo Studios — Intro Call`
4. Set duration (e.g. 30 min), your availability hours, and location (Google Meet link)
5. **Save** → click **Copy booking page link** (looks like `https://calendar.google.com/calendar/app/schedule/...`)

### Option B — Calendly (free tier)
1. Sign up at https://calendly.com with the treo Gmail
2. Create a 30-min event type `Intro Call`
3. Copy your public booking link (looks like `https://calendly.com/treo-studios/intro-call`)

### Step 5: Connect it to the site
1. Vercel → **Settings → Environment Variables** → add:
   - `VITE_BOOKING_URL` = *(paste the link from Option A or B)*
2. **Redeploy** (this is a build-time variable, so redeploy is required)
3. Every "Book a free call" button on the site will now open your calendar. Until you set it, those buttons go to the contact form instead — nothing is broken.

---

## Part 3 — Edit prices (optional, 1 minute)

Starting prices live in one file: `src/content/pricing.ts`
Change the `from` numbers there, commit, and Vercel redeploys automatically.
Only publish prices you will actually quote from.

## Part 4 — Analytics and final deployment checks

1. In Vercel, open your project → **Analytics** → **Enable Web Analytics** (if it is not already enabled). The site includes the Vercel Analytics script and tracks page views without advertising trackers.
2. Make sure the latest code is deployed. Then open the homepage, Projects, Pricing, About, Contact, Privacy and Terms pages and check that each loads.
3. Submit one real test enquiry. You should receive exactly **two** emails: the studio notification and the visitor confirmation. Check the visitor’s spam folder on the first test.
4. Open a booking button after adding `VITE_BOOKING_URL`; it should open your calendar in a new tab.
5. Visit `https://treo-studios.com/api/health`; it should report `mailConfigured: true`. Visit a fake address such as `https://treo-studios.com/not-a-real-page`; it should show the 404 page with an HTTP 404 status, not the homepage.
6. If Vercel asks you to choose a Node.js version, use Node 22.x (Node 20.19 or newer is the minimum).

## Troubleshooting
- **Form says "Email service is not configured"** → SMTP env vars missing. See Part 1, Step 3–4.
- **Emails go to spam** → first sends from a new App Password often land in spam. Mark "Not spam" once; Gmail learns.
- **Booking button goes to contact form** → `VITE_BOOKING_URL` not set or not redeployed. See Part 2, Step 5.
- **Never paste your App Password into chat, code, or GitHub.** It lives only in Vercel env vars.
