# Deploying TubeWell Frontend to Vercel

## Prerequisites
1. Install Vercel CLI: `npm install -g vercel`
2. Create a free account at https://vercel.com

## Steps:

### 1. Prepare the build
```bash
cd frontend/tubewell-app
npm run build
```

### 2. Create vercel.json configuration
```json
{
  "version": 2,
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### 3. Deploy
```bash
vercel --prod
```

## Alternative: GitHub Pages
1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Configure to deploy from main branch /docs folder
4. Build to docs folder: `ng build --output-path docs --base-href "/your-repo-name/"`

## Alternative: Netlify
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Build: `npm run build`
3. Deploy: `netlify deploy --prod --dir=dist/tubewell-app`
