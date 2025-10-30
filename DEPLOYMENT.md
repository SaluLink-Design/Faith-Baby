# SaluLink Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit: SaluLink Chronic Treatment App"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Next.js
     - Build Command: `npm run build`
     - Output Directory: `.next`
   - Add Environment Variables:
     - `HF_TOKEN`: Your Hugging Face token
     - `NEXT_PUBLIC_HF_TOKEN`: Your Hugging Face token

3. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live at `your-app.vercel.app`

#### Custom Domain (Optional)

- In Vercel dashboard → Settings → Domains
- Add your custom domain
- Update DNS records as instructed

---

### Option 2: Netlify

1. **Build the App**

   ```bash
   npm run build
   npm run export
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `out/` folder
   - Or connect to GitHub for automatic deployments

3. **Configure**
   - Build command: `npm run build && npm run export`
   - Publish directory: `out`
   - Add environment variables in Netlify dashboard

---

### Option 3: Self-Hosted (VPS/Cloud)

#### Requirements

- Ubuntu 20.04+ or similar
- Node.js 18+
- Nginx or Apache
- PM2 for process management

#### Setup

1. **Install Node.js**

   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Install PM2**

   ```bash
   sudo npm install -g pm2
   ```

3. **Clone and Setup**

   ```bash
   cd /var/www
   git clone YOUR_REPO_URL salulink
   cd salulink
   npm install
   npm run build
   ```

4. **Create Environment File**

   ```bash
   cp .env.example .env.local
   # Edit .env.local with your tokens
   nano .env.local
   ```

5. **Start with PM2**

   ```bash
   pm2 start npm --name "salulink" -- start
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx**

   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

7. **Enable and Restart Nginx**

   ```bash
   sudo ln -s /etc/nginx/sites-available/salulink /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **Setup SSL (Optional)**

   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

### Option 4: Docker

#### Dockerfile

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

#### docker-compose.yml

```yaml
version: '3.8'
services:
  salulink:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - HF_TOKEN=${HF_TOKEN}
      - NEXT_PUBLIC_HF_TOKEN=${NEXT_PUBLIC_HF_TOKEN}
    restart: unless-stopped
```

#### Deploy

```bash
docker-compose up -d
```

---

## 🔒 Security Checklist

- [ ] Environment variables secured
- [ ] API tokens not committed to Git
- [ ] HTTPS enabled (SSL certificate)
- [ ] CORS configured if needed
- [ ] Rate limiting implemented (if using API)
- [ ] Regular security updates
- [ ] Backup strategy in place

---

## 📊 Monitoring & Analytics

### Vercel Analytics

```bash
npm install @vercel/analytics
```

Add to `pages/_app.tsx`:

```typescript
import { Analytics } from '@vercel/analytics/react';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
```

### Google Analytics

Add to `pages/_document.tsx`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

---

## 🔧 Performance Optimization

### Image Optimization

- Use Next.js Image component
- Optimize CSV files (compress if large)
- Enable caching headers

### Build Optimization

```javascript
// next.config.js
module.exports = {
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  
  images: {
    domains: ['your-domain.com'],
  },
}
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
```

---

## 📱 Mobile Deployment (Optional)

### Convert to PWA

1. **Install dependencies**

   ```bash
   npm install next-pwa
   ```

2. **Configure next.config.js**

   ```javascript
   const withPWA = require('next-pwa');
   
   module.exports = withPWA({
     pwa: {
       dest: 'public',
       register: true,
       skipWaiting: true,
     }
   });
   ```

3. **Add manifest.json** in `public/`

---

## 🧪 Testing Before Deployment

```bash
# Build production version locally
npm run build

# Start production server
npm start

# Test on http://localhost:3000
```

### Checklist

- [ ] All modules working
- [ ] CSV files loading
- [ ] PDF export working
- [ ] Case saving/loading
- [ ] Mobile responsive
- [ ] Browser compatibility
- [ ] Performance acceptable

---

## 📞 Troubleshooting Deployment Issues

### Build Fails

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

- Ensure they start with `NEXT_PUBLIC_` for client-side
- Restart build after adding variables
- Check deployment platform dashboard

### CSV Files Not Found

- Ensure files are in `public/` directory
- Check file names match exactly
- Verify deployment includes `public/` folder

---

## 🎯 Post-Deployment

1. **Test thoroughly** on production URL
2. **Monitor errors** in console/logs
3. **Setup uptime monitoring** (e.g., UptimeRobot)
4. **Configure backups** for localStorage data
5. **Document** production URL and credentials
6. **Train users** on the system

---

**Need help?** Contact the development team or check the main README.md

