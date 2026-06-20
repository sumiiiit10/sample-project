# 💕 Date Website — Deploy Guide

## Project structure
```
date-site/
├── api/
│   └── submit.js        ← serverless function (sends the email)
├── public/
│   └── index.html       ← the website
├── vercel.json          ← vercel routing config
├── package.json
└── README.md
```

---

## Step 1 — Get a free Resend API key (2 min)

1. Go to **https://resend.com** → Sign up (free, no credit card)
2. Click **API Keys** in the sidebar → **Create API Key**
3. Copy the key — looks like `re_xxxxxxxxxxxx`
4. That's it. The free plan gives you **3,000 emails/month**.

> ⚠️ On the free plan, you can only send TO the email you signed up with.
> So use YOUR email as both sender and recipient — it works perfectly.

---

## Step 2 — Deploy to Vercel (3 min)

### Option A — Vercel Dashboard (no terminal needed)

1. Go to **https://vercel.com** → Sign up / Log in
2. Click **Add New → Project**
3. Choose **"Import from GitHub"** — first push this folder to a GitHub repo:
   - Go to github.com → New repo (call it `date-site`, set to **Private**)
   - Upload all these files (drag & drop or use GitHub Desktop)
4. Back in Vercel → import that repo → click **Deploy**

### Option B — Vercel CLI (if you have Node.js)

```bash
npm i -g vercel
cd date-site
vercel
# follow the prompts, choose defaults
```

---

## Step 3 — Add your secret environment variables

After deploy, in the Vercel dashboard:

1. Open your project → **Settings** → **Environment Variables**
2. Add these two:

| Name              | Value                          |
|-------------------|-------------------------------|
| `RESEND_API_KEY`  | `re_your_key_here`            |
| `TO_EMAIL`        | `youremail@gmail.com`         |

3. Click **Save** → go to **Deployments** → click **Redeploy** (top right)

---

## Step 4 — Share the link 💕

Vercel gives you a URL like `https://date-site-xyz.vercel.app`

Send it to her. When she fills it out and hits submit, you'll get an email like:

```
Subject: 💕 She Said YES!! Here are the details 🌸

📅  Saturday, 28 June 2025 at 07:30 PM
📍  Café XYZ, Koregaon Park
🎉  ☕ Café date
📱  +91 98765 43210
```

---

## Checking responses (Admin panel)

Open the site on the same device she used → type `admin` on your keyboard → secret dashboard pops up.

---

## Common issues

**Email not arriving?**
- Check your spam folder
- Make sure `TO_EMAIL` matches the email you signed up to Resend with (free tier restriction)
- Check Vercel logs: Project → Functions → `api/submit` → View logs

**"Method not allowed" error?**
- Make sure vercel.json is in the root of the project (same level as api/ and public/)
