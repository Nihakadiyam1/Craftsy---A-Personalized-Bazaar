# Craftsy Backend Deployment Guide

## Quick Start Deployment (Railway)

### 1. Create Railway Account
- Go to [railway.app](https://railway.app)
- Sign up with GitHub
- Create a new project

### 2. Connect GitHub Repository
- Click "New Project" → "Deploy from GitHub repo"
- Select your Craftsy backend repository
- Railway will auto-detect Node.js

### 3. Configure Environment Variables
In Railway Dashboard, add these variables:
\`\`\`
MONGODB_URI=your_mongodb_atlas_url
JWT_SECRET=your_secret_key
RAZORPAY_KEY_ID=your_razorpay_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_app_password
NODE_ENV=production
\`\`\`

### 4. Deploy
- Railway auto-deploys on push to main
- View logs in Railway Dashboard
- Get your API URL from Railway

## Alternative: Render.com

### 1. Create Render Account
- Go to [render.com](https://render.com)
- Sign up with GitHub

### 2. Create New Web Service
- Click "New+" → "Web Service"
- Connect GitHub repo
- Set Build Command: `npm install && npm run build`
- Set Start Command: `npm start`

### 3. Add Environment Variables
- In Environment section, add all required env vars

### 4. Deploy
- Click "Deploy"
- Wait for build to complete

## Database Setup (MongoDB Atlas)

### 1. Create Atlas Account
- Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
- Sign up free

### 2. Create Cluster
- Click "Create Deployment"
- Choose Free tier (M0)
- Select region closest to you
- Click "Create Deployment"

### 3. Get Connection String
- Click "Drivers"
- Copy connection string
- Use as MONGODB_URI

## Payment Setup (Razorpay)

### 1. Create Razorpay Account
- Go to [razorpay.com](https://razorpay.com)
- Sign up and verify

### 2. Get API Keys
- Go to Settings → API Keys
- Copy Key ID and Secret
- Add to environment variables

## Email Setup (Gmail)

### 1. Enable 2-Factor Authentication
- Go to myaccount.google.com
- Enable 2FA

### 2. Create App Password
- Go to Security section
- Generate App Password
- Use this in SMTP_PASS

## Cloudinary Setup

### 1. Create Account
- Go to [cloudinary.com](https://cloudinary.com)
- Sign up

### 2. Get Credentials
- Go to Dashboard
- Copy Cloud Name, API Key, API Secret

## Testing Production Deployment

\`\`\`bash
# Test health endpoint
curl https://your-api-url/api/health

# Test login
curl -X POST https://your-api-url/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"SecurePass123!"}'
\`\`\`

## Monitoring

### Railway
- Dashboard shows real-time logs
- Set up alerts for errors
- Monitor CPU/Memory usage

### Sentry (Optional)
Add error tracking:
\`\`\`bash
npm install @sentry/node
\`\`\`

## Performance Optimization

1. **Enable Caching**
   - Add Redis for session caching
   - Cache product listings

2. **Database Indexing**
   - Indexes are set in models
   - Monitor slow queries

3. **CDN for Images**
   - Cloudinary handles CDN
   - Images auto-optimize

## Security Checklist

- [x] All environment variables secured
- [x] HTTPS/TLS enabled
- [x] JWT token expiration set
- [x] Password hashing with bcrypt
- [x] CORS properly configured
- [x] API rate limiting enabled
- [x] Input validation on all endpoints
- [x] Database backups configured
- [x] Error messages don't leak sensitive info
- [x] Admin endpoints protected

## Troubleshooting

### Common Issues

**MongoDB Connection Error**
\`\`\`
Error: connect ECONNREFUSED
\`\`\`
Solution: Check MONGODB_URI format and network access

**Razorpay Key Invalid**
\`\`\`
Error: Invalid API Key
\`\`\`
Solution: Verify keys copied correctly without spaces

**Email Not Sending**
\`\`\`
Error: Invalid login credentials
\`\`\`
Solution: Use App Password, not regular password

**CORS Error**
\`\`\`
Access to XMLHttpRequest has been blocked by CORS policy
\`\`\`
Solution: Update CORS_ORIGIN in .env with frontend URL

## Support & Resources

- Railway Docs: https://docs.railway.app
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
- Razorpay Integration: https://razorpay.com/docs
- Nodemailer Guide: https://nodemailer.com/
- Cloudinary Docs: https://cloudinary.com/documentation
\`\`\`

```plaintext file="server/.env.production"
# Production Environment Variables
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/craftsy
NODE_ENV=production
PORT=5000
HOST=0.0.0.0

JWT_SECRET=your_super_secret_production_jwt_key_min_32_chars
JWT_EXPIRATION=24h
JWT_REFRESH_SECRET=your_super_secret_refresh_key_min_32_chars
JWT_REFRESH_EXPIRATION=7d

CORS_ORIGIN=https://craftsy-frontend.vercel.app

CLOUDINARY_CLOUD_NAME=production_cloud_name
CLOUDINARY_API_KEY=production_api_key
CLOUDINARY_API_SECRET=production_api_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=production_email@gmail.com
SMTP_PASS=production_app_password
SMTP_FROM=noreply@craftsy.com

RAZORPAY_KEY_ID=rzp_live_production_key
RAZORPAY_KEY_SECRET=production_secret_key

REDIS_URL=redis://production-redis-url:6379

MAX_FILE_SIZE=5242880
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp

ADMIN_IDS=admin_user_id_1,admin_user_id_2

LOG_LEVEL=info
