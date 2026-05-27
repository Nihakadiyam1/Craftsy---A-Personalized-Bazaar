# Craftsy Backend - Quick Start Guide

## 🚀 Start in 5 Minutes

### Option 1: Local Development (Recommended for Testing)

#### Prerequisites
- Node.js 18+
- MongoDB running locally

#### Steps

1. **Clone and Install**
\`\`\`bash
cd server
npm install
\`\`\`

2. **Create .env file**
\`\`\`bash
cp .env.example .env
# Edit .env with your configuration
\`\`\`

3. **Start Server**
\`\`\`bash
npm run dev
\`\`\`

4. **Seed Data (Optional)**
\`\`\`bash
npm run seed
\`\`\`

5. **Test**
\`\`\`bash
curl http://localhost:5000/api/health
\`\`\`

### Option 2: Docker Compose (Recommended for Production)

#### Prerequisites
- Docker installed

#### Steps

1. **Start All Services**
\`\`\`bash
docker-compose up -d
\`\`\`

2. **View Logs**
\`\`\`bash
docker-compose logs -f api
\`\`\`

3. **Stop Services**
\`\`\`bash
docker-compose down
\`\`\`

## 📊 Available Endpoints

### Authentication
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - Login user
- \`GET /api/auth/me\` - Get current user
- \`POST /api/auth/forgot-password\` - Request password reset
- \`POST /api/auth/reset-password\` - Reset password

### Products
- \`GET /api/products\` - List products (with filters)
- \`GET /api/products/:productId\` - Get product details
- \`POST /api/products\` - Create product (artisan)
- \`PUT /api/products/:productId\` - Update product (artisan)
- \`DELETE /api/products/:productId\` - Delete product (artisan)

### Orders
- \`POST /api/orders\` - Create order
- \`GET /api/orders/customer/orders\` - Get customer orders
- \`GET /api/orders/artisan/orders\` - Get artisan orders
- \`GET /api/orders/:orderId\` - Get order details
- \`PUT /api/orders/:orderId/status\` - Update order status
- \`POST /api/orders/:orderId/cancel\` - Cancel order

### Payments
- \`POST /api/payments/create-order\` - Create payment order
- \`POST /api/payments/verify-payment\` - Verify payment
- \`POST /api/payments/refund/:paymentId\` - Request refund

### Reviews
- \`POST /api/reviews\` - Create review
- \`GET /api/reviews/product/:productId\` - Get product reviews
- \`POST /api/reviews/:reviewId/helpful\` - Mark review as helpful

### Cart & Wishlist
- \`GET /api/cart\` - Get cart
- \`POST /api/cart/add\` - Add to cart
- \`POST /api/cart/remove\` - Remove from cart
- \`GET /api/wishlist\` - Get wishlist
- \`POST /api/wishlist/add\` - Add to wishlist
- \`POST /api/wishlist/remove\` - Remove from wishlist

### Admin
- \`GET /api/admin/users\` - Get all users
- \`GET /api/admin/products/pending\` - Get pending products
- \`GET /api/admin/analytics/overview\` - Get platform stats
- \`GET /api/admin/reviews/pending\` - Get pending reviews

## 🧪 Test with cURL

### Register
\`\`\`bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "SecurePass123!",
    "userType": "customer"
  }'
\`\`\`

### Login
\`\`\`bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
\`\`\`

### Get Products
\`\`\`bash
curl http://localhost:5000/api/products
\`\`\`

## 📝 Environment Configuration

Required variables in .env:

- \`MONGODB_URI\` - MongoDB connection string
- \`JWT_SECRET\` - Secret key for JWT (min 32 chars)
- \`SMTP_USER\` - Gmail for emails
- \`SMTP_PASS\` - Gmail app password
- \`CLOUDINARY_CLOUD_NAME\` - Cloudinary account
- \`RAZORPAY_KEY_ID\` - Razorpay payment key
- \`FRONTEND_URL\` - Frontend URL for email links

## 🔧 Troubleshooting

**MongoDB Connection Error**
- Check if MongoDB is running: \`mongod\`
- Verify MONGODB_URI in .env

**Port Already in Use**
- Change PORT in .env or kill process: \`lsof -i :5000\`

**Email Not Sending**
- Enable 2FA on Gmail
- Generate App Password: https://myaccount.google.com/apppasswords
- Use App Password in SMTP_PASS

**Upload Issues**
- Verify Cloudinary credentials
- Check MAX_FILE_SIZE setting

## 📚 Useful Commands

\`\`\`bash
npm run build      # Compile TypeScript
npm run lint       # Check code style
npm run lint:fix   # Fix code style
npm run seed       # Populate test data
npm run dev        # Development mode with auto-reload
npm start          # Production mode
\`\`\`

## 🚀 Deployment Checklist

- [ ] Set NODE_ENV=production
- [ ] Use strong JWT_SECRET
- [ ] Configure CORS_ORIGIN
- [ ] Setup MongoDB Atlas
- [ ] Setup Cloudinary
- [ ] Setup Razorpay
- [ ] Setup Gmail for emails
- [ ] Run database migrations
- [ ] Test all endpoints
- [ ] Setup error logging
- [ ] Configure backups

## 📞 Support

For issues, check:
- MongoDB logs
- Application logs (npm run dev)
- Network requests in browser DevTools
- Email spam folder for test emails
\`\`\`
\`\`\`

```plaintext file="server/.gitignore"
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Environment
.env
.env.local
.env.*.local

# Build
dist/
build/
*.tsbuildinfo

# Logs
logs/
*.log
npm-debug.log*

# OS
.DS_Store
Thumbs.db
.vscode/
.idea/

# IDE
*.swp
*.swo
*~

# Testing
coverage/
.nyc_output/

# Runtime
tmp/
temp/
