# Craftsy Backend Server

Complete backend server for the Craftsy e-commerce platform handling all CRUD operations, authentication, and business logic.

## Features

- ✅ User Authentication (Register, Login, Logout)
- ✅ Role-based Access Control (Customer, Artisan, Admin)
- ✅ Complete Product CRUD Operations
- ✅ Order Management System
- ✅ Review & Rating System
- ✅ Cart Management
- ✅ Wishlist Management
- ✅ Artisan Dashboard & Analytics
- ✅ JWT-based Security
- ✅ MongoDB Integration with Mongoose
- ✅ Input Validation & Error Handling
- ✅ RESTful API Design

## Prerequisites

- Node.js 16+ and npm
- MongoDB 4.4+
- Redis (optional, for caching)

## Installation

\`\`\`bash
# Clone repository
git clone <repository-url>
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
\`\`\`

## Configuration

Edit `.env` file with your settings:

\`\`\`
MONGODB_URI=mongodb://localhost:27017/craftsy
JWT_SECRET=your_secret_key
CORS_ORIGIN=http://localhost:3000
PORT=5000
\`\`\`

## Running the Server

\`\`\`bash
# Development mode with auto-reload
npm run dev

# Production mode
npm run build
npm start

# Seed database with sample data
npm run seed
\`\`\`

Server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users/search` - Search users

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Artisan)
- `PUT /api/products/:id` - Update product (Artisan)
- `DELETE /api/products/:id` - Delete product (Artisan)
- `GET /api/products/artisan/:artisanId` - Get artisan's products

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/customer/orders` - Get customer orders
- `GET /api/orders/artisan/orders` - Get artisan orders
- `GET /api/orders/:orderId` - Get order details
- `PUT /api/orders/:orderId/status` - Update order status

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews/:reviewId/helpful` - Mark review as helpful

### Artisans
- `GET /api/artisans/:artisanId` - Get artisan profile
- `PUT /api/artisans/:artisanId` - Update artisan profile
- `GET /api/artisans/:artisanId/stats` - Get artisan dashboard stats

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add item to cart
- `DELETE /api/cart/remove/:productId` - Remove from cart
- `DELETE /api/cart/clear` - Clear cart

### Wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist/add` - Add to wishlist
- `DELETE /api/wishlist/remove/:productId` - Remove from wishlist

## Project Structure

\`\`\`
server/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── requestLogger.ts
│   ├── models/
│   │   ├── User.ts
│   │   ├── Artisan.ts
│   │   ├── Product.ts
│   │   ├── Order.ts
│   │   ├── Review.ts
│   │   ├── Cart.ts
│   │   └── Wishlist.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── user.routes.ts
│   │   ├── product.routes.ts
│   │   ├── order.routes.ts
│   │   ├── review.routes.ts
│   │   ├── artisan.routes.ts
│   │   ├── cart.routes.ts
│   │   └── wishlist.routes.ts
│   ├── scripts/
│   │   └── seed.ts
│   └── server.ts
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
\`\`\`

## Authentication

The server uses JWT (JSON Web Tokens) for authentication:

1. User logs in with email and password
2. Server validates credentials and issues a JWT token
3. Client includes token in Authorization header: `Bearer <token>`
4. Server verifies token on each request

## Error Handling

All endpoints return consistent error responses:

\`\`\`json
{
  "success": false,
  "message": "Error description",
  "errors": [
    { "field": "email", "message": "Invalid email format" }
  ]
}
\`\`\`

## Testing Credentials

After seeding, use these credentials:

**Customer:**
- Email: priya@example.com
- Password: password123

**Artisan:**
- Email: arjun@example.com
- Password: password123

## Development Tips

- Use Postman or Insomnia to test API endpoints
- Check server logs for detailed error messages
- Validate all inputs before processing
- Always include proper error handling
- Use TypeScript for type safety

## Deployment

1. Build the project: `npm run build`
2. Set environment variables on production server
3. Run with: `npm start`
4. Use process manager like PM2: `pm2 start dist/server.js`

## Support

For issues or questions, please contact the development team.

## License

MIT License - See LICENSE file for details
