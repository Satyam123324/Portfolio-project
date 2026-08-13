# 🚀 Deploy your portfolio (Vercel + Render + MongoDB Atlas)

Your project has two parts:
- **`client/`** → the website (React/Vite) → hosted on **Vercel**
- **`server/`** → the contact-form API (Express) → hosted on **Render**
- The API stores messages in **MongoDB Atlas** (free cloud database)

Do the steps **in this order**. Total time ≈ 20–25 min. It's free.

---

## Step 0 — Push your code to GitHub (required first)

Deployment reads from GitHub, so push first. In a terminal:

```
cd "C:\Users\satya\OneDrive\Desktop\Portfolio Project"
git push -u origin main --force
```

Approve the GitHub sign-in if it pops up. (If your repo's default branch is
`master`, use `git push origin main:master --force`.)

---

## Step 1 — MongoDB Atlas (the database)

1. Go to **https://www.mongodb.com/atlas** → **Try Free** → sign up.
2. Create a **free M0 cluster** (any cloud/region near you) → **Create**.
3. **Database Access** (left menu) → **Add New Database User**:
   - Username: `portfolio` · Password: click **Autogenerate** and **copy it**.
   - Role: **Read and write to any database** → **Add User**.
4. **Network Access** → **Add IP Address** → **Allow access from anywhere**
   (`0.0.0.0/0`) → **Confirm**. (Render's IP isn't fixed, so this is needed.)
5. **Database** → **Connect** → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://portfolio:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Replace `<password>` with the password from step 3, and add a database name
   before the `?` so it becomes `.../portfolio?retryWrites...`:
   ```
   mongodb+srv://portfolio:YOURPASS@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
   ```
   **Keep this string handy** — it's your `MONGO_URI`.

---

## Step 2 — Render (the backend API)

1. Go to **https://render.com** → sign up **with GitHub** (easiest).
2. **New +** → **Web Service** → connect your `Portfolio-project` repo.
3. Fill in:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** **Free**
4. **Environment Variables** → **Add**:
   | Key | Value |
   |-----|-------|
   | `MONGO_URI` | the string from Step 1 |
   | `CLIENT_ORIGIN` | `*` (temporary — we fix it in Step 4) |
5. **Create Web Service**. Wait for it to go **Live**, then copy its URL, e.g.
   `https://satyam-portfolio-api.onrender.com`. **Keep this URL** — it's your `VITE_API_URL`.

> Free Render services **sleep after ~15 min idle**; the first request then takes
> ~30–50s to wake. That's normal for a free demo.

---

## Step 3 — Vercel (the website)

1. Go to **https://vercel.com** → sign up **with GitHub**.
2. **Add New… → Project** → import your `Portfolio-project` repo.
3. In the setup screen:
   - **Root Directory:** click **Edit** → choose **`client`**.
   - Framework preset auto-detects **Vite** (build `npm run build`, output `dist`).
4. **Environment Variables** → add:
   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | your Render URL from Step 2 (no trailing slash) |
5. **Deploy**. In ~1 min you'll get your live URL, e.g.
   `https://portfolio-project-satyam.vercel.app`. 🎉 **Copy it.**

---

## Step 4 — Connect the two (fix CORS)

1. Back in **Render** → your service → **Environment** → edit **`CLIENT_ORIGIN`**:
   set it to your **Vercel URL** (no trailing slash), e.g.
   `https://portfolio-project-satyam.vercel.app`
2. **Save** — Render redeploys automatically.
3. Open your Vercel site → go to **Contact** → send a test message. It should say
   “message has been sent.” (First send may be slow if Render was asleep.)

Done! Your portfolio is live, and contact messages save to MongoDB.

---

## Updating later

Every time you `git push`, **Vercel and Render redeploy automatically**. To edit
content, change `client/src/data/portfolio.js`, commit, and push.

## Custom domain (optional)

In Vercel → your project → **Settings → Domains**, add a domain you own
(e.g. `satyam.dev`). Then update `CLIENT_ORIGIN` on Render to include it.
