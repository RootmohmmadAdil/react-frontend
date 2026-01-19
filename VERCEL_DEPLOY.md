# Vercel Deployment Guide for PashuSewa React App

## 🚀 Quick Deploy to Vercel

### Method 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI globally:**
```bash
npm install -g vercel
```

2. **Navigate to your project:**
```bash
cd "c:\Users\MD ADIL\OneDrive\Desktop\pashusewa-main\react-frontend"
```

3. **Login to Vercel:**
```bash
vercel login
```

4. **Deploy:**
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **pashusewa-react** (or your choice)
- In which directory is your code located? **.**
- Want to override settings? **N**

5. **Deploy to production:**
```bash
vercel --prod
```

### Method 2: Deploy via Vercel Website

1. **Push your code to GitHub:**
   ```bash
   cd "c:\Users\MD ADIL\OneDrive\Desktop\pashusewa-main\react-frontend"
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/pashusewa-react.git
   git push -u origin main
   ```

2. **Go to [Vercel Dashboard](https://vercel.com/new)**

3. **Import your GitHub repository:**
   - Click "Add New" → "Project"
   - Select your GitHub repository
   - Click "Import"

4. **Configure project settings:**
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (or leave empty)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

5. **Add Environment Variables:**
   - Click "Environment Variables"
   - Add: `VITE_API_URL` = `your-cloudflare-worker-url`

6. **Click "Deploy"**

## ⚙️ Environment Variables

After deployment, add your environment variables:

1. Go to your project in Vercel Dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add the following:
   - **Key:** `VITE_API_URL`
   - **Value:** Your Cloudflare Worker URL
   - **Environment:** Production, Preview, Development

4. Redeploy to apply changes

## 🔧 Pre-Deployment Checklist

- ✅ All dependencies installed (`npm install`)
- ✅ Build works locally (`npm run build`)
- ✅ Environment variables configured
- ✅ Backend API is accessible
- ✅ CORS configured in backend for your domain

## 📝 Build Commands Reference

**Test build locally:**
```bash
npm run build
```

**Preview build locally:**
```bash
npm run preview
```

**Clean build (if needed):**
```bash
rm -rf dist node_modules
npm install
npm run build
```

## 🌐 Custom Domain (Optional)

1. Go to your project in Vercel
2. Navigate to **Settings** → **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions

## 🔄 Automatic Deployments

Once connected to GitHub:
- **Push to main branch** → Automatic production deployment
- **Push to other branches** → Automatic preview deployments
- **Pull requests** → Automatic preview URLs

## 🐛 Troubleshooting

### Build fails?
- Check `npm run build` works locally
- Ensure all dependencies are in `package.json`
- Check Node.js version compatibility

### Environment variables not working?
- Ensure they start with `VITE_`
- Redeploy after adding variables
- Check they're set for correct environment

### Routing issues (404 on refresh)?
- `vercel.json` is already configured with rewrites
- Ensure it's in the root of your project

### API calls failing?
- Check CORS settings in backend
- Verify `VITE_API_URL` is correct
- Check browser console for errors

## 📊 Post-Deployment

Your app will be available at:
- **Production:** `https://pashusewa-react.vercel.app`
- **Custom domain:** (if configured)

### Monitor your deployment:
1. View deployment logs in Vercel Dashboard
2. Check Analytics for traffic
3. Monitor Functions for API performance

## 🎯 Next Steps After Deployment

1. ✅ Test all features in production
2. ✅ Verify geolocation works (requires HTTPS)
3. ✅ Test image uploads
4. ✅ Check admin panel functionality
5. ✅ Configure custom domain (optional)
6. ✅ Set up monitoring and analytics

---

**Need help? Check [Vercel Documentation](https://vercel.com/docs)**
