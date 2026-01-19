# 🚀 Deploy to Vercel - Quick Guide

## ✅ Build Successful!

Your project has been built successfully and is ready for deployment.

Build output location: `dist/` folder

---

## 📦 Option 1: Deploy Now with Vercel CLI

### Step 1: Login to Vercel
```bash
vercel login
```
This will open your browser to authenticate.

### Step 2: Deploy
```bash
cd "c:\Users\MD ADIL\OneDrive\Desktop\pashusewa-main\react-frontend"
vercel
```

Follow the interactive prompts:
- **Set up and deploy?** → Press **Y**
- **Which scope?** → Select your account
- **Link to existing project?** → Press **N** (for new project)
- **What's your project's name?** → Type: **pashusewa-react** (or any name)
- **In which directory?** → Press Enter (uses current directory)
- **Want to override settings?** → Press **N**

### Step 3: Deploy to Production
After the preview deployment succeeds:
```bash
vercel --prod
```

Your app will be live at: `https://your-project-name.vercel.app`

---

## 📦 Option 2: Deploy via Vercel Website

### Step 1: Create GitHub Repository

```bash
cd "c:\Users\MD ADIL\OneDrive\Desktop\pashusewa-main\react-frontend"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Ready for deployment"

# Create main branch
git branch -M main
```

### Step 2: Push to GitHub

1. Go to [GitHub](https://github.com/new) and create a new repository named `pashusewa-react`

2. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/pashusewa-react.git
git push -u origin main
```

### Step 3: Import to Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new)

2. Click **"Import Git Repository"**

3. Select your GitHub repository: `pashusewa-react`

4. Configure Build Settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `./`
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `dist` (auto-detected)

5. Click **"Deploy"**

---

## ⚙️ IMPORTANT: Environment Variables

After deployment, you MUST add environment variables:

1. Go to your project in [Vercel Dashboard](https://vercel.com/dashboard)

2. Click on your project → **Settings** → **Environment Variables**

3. Add the following:

| Key | Value | Environments |
|-----|-------|--------------|
| `VITE_API_URL` | Your Cloudflare Worker URL | Production, Preview, Development |

Example: `https://your-worker.workers.dev`

4. **Redeploy** to apply the changes:
   - Go to **Deployments** tab
   - Click the three dots on latest deployment
   - Select **Redeploy**

---

## 🔍 Verify Deployment

After deployment completes:

1. ✅ Visit your live URL
2. ✅ Test report submission
3. ✅ Test admin panel
4. ✅ Check geolocation works (requires HTTPS ✓)
5. ✅ Test image uploads
6. ✅ Verify API connections

---

## 🎯 Your Deployment URLs

Once deployed, you'll get:

- **Production URL:** `https://pashusewa-react.vercel.app`
- **Deployment URL:** `https://pashusewa-react-xxx.vercel.app` (unique per deployment)
- **Custom Domain:** (optional - configure in settings)

---

## 📱 Automatic Deployments (with GitHub)

Once connected to GitHub:
- ✅ Push to `main` branch → Auto-deploy to production
- ✅ Create pull request → Get preview URL
- ✅ Push to feature branch → Get branch preview

---

## 🐛 Troubleshooting

### API not connecting?
1. Check environment variable `VITE_API_URL` is set correctly
2. Make sure backend CORS allows your Vercel domain
3. Redeploy after adding environment variables

### Routing issues (404 on page refresh)?
- ✅ Already configured in `vercel.json`
- All routes redirect to `index.html`

### Build fails?
- Check build logs in Vercel dashboard
- Verify `npm run build` works locally
- Check Node.js version compatibility

---

## 🎨 Custom Domain (Optional)

1. Go to project **Settings** → **Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

---

## 📊 Monitor Your App

In Vercel Dashboard you can:
- View deployment logs
- Check analytics
- Monitor performance
- View error logs
- Manage environment variables

---

## 🔄 Update Deployment

### Via CLI:
```bash
cd "c:\Users\MD ADIL\OneDrive\Desktop\pashusewa-main\react-frontend"
git add .
git commit -m "Update features"
vercel --prod
```

### Via GitHub:
```bash
git add .
git commit -m "Update features"
git push origin main
```
Automatically deploys to Vercel!

---

## 🎉 Ready to Deploy!

Choose your preferred method above and deploy your app now!

**Recommended:** Start with Option 1 (CLI) for fastest deployment.

Need help? Check [Vercel Documentation](https://vercel.com/docs)
