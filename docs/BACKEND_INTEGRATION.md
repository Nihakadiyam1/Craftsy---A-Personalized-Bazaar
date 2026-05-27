# Backend Integration Guide

## Overview

This guide explains how the Craftsy frontend integrates with your existing backend API built with Node.js, MongoDB, Express, and Cloudinary.

## Architecture

\`\`\`
Frontend (Next.js)  →  API Client (Axios)  →  Backend API (Express)
                                              ↓
                                          MongoDB
                                              ↓
                                          Cloudinary
\`\`\`

## Setup

### 1. Environment Variables

Create `.env.local` in your project root:

\`\`\`env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_preset
\`\`\`

### 2. API Client Configuration

The API client (`lib/api-client.ts`) handles:
- Authentication tokens
- Request/response interceptors
- Error handling
- Token refresh

### 3. Service Layer

Services encapsulate API calls:
- `AuthService` - Authentication operations
- `ProductService` - Product CRUD operations
- `CloudinaryService` - Image uploads

## Authentication Flow

### Login Sequence

\`\`\`typescript
// 1. User submits credentials
const { login } = useAuth()
await login({ email, password })

// 2. API returns JWT token
// 3. Token stored in localStorage
// 4. Token attached to subsequent requests
\`\`\`

### Token Management

\`\`\`typescript
// Token automatically added to headers
apiClient.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
\`\`\`

### Token Refresh

\`\`\`typescript
// Auto-refresh on 401 responses
apiClient.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      // Attempt token refresh
      const newToken = await refreshToken()
      // Retry original request
    }
  }
)
\`\`\`

## Product Management

### Fetching Products

\`\`\`typescript
import { useProducts } from '@/hooks/useProducts'

function ProductList() {
  const { products, loading, updateFilters } = useProducts({
    category: 'clothing',
    page: 1,
    limit: 20
  })

  // Update filters
  const handleFilter = () => {
    updateFilters({ minPrice: 1000, maxPrice: 5000 })
  }
}
\`\`\`

### Creating Products (Seller/Admin)

\`\`\`typescript
import { ProductService } from '@/services/product.service'

async function createProduct(data) {
  const product = await ProductService.createProduct({
    name: 'Handwoven Saree',
    price: 2500,
    category: 'clothing',
    images: [/* uploaded URLs */],
    stock: 10
  })
}
\`\`\`

## Image Upload

### Single Image Upload

\`\`\`typescript
import { useImageUpload } from '@/hooks/useImageUpload'

function ImageUploadForm() {
  const { uploadSingle, uploading, progress } = useImageUpload()

  const handleUpload = async (file: File) => {
    const result = await uploadSingle(file, 'craftsy/products')
    // result.secure_url - Image URL
    // result.public_id - For deletion
  }
}
\`\`\`

### Multiple Images with Component

\`\`\`tsx
import { ImageUploader } from '@/components/ImageUploader'

function ProductForm() {
  const [images, setImages] = useState([])

  return (
    <ImageUploader
      maxFiles={5}
      folder="craftsy/products"
      onUploadComplete={(urls, publicIds) => {
        setImages(urls)
      }}
    />
  )
}
\`\`\`

## Error Handling

### Global Error Handler

\`\`\`typescript
import { handleApiError } from '@/lib/api-error'

try {
  await ProductService.createProduct(data)
} catch (error) {
  const apiError = handleApiError(error)
  console.error(apiError.message)
  // Handle validation errors
  if (apiError.errors) {
    Object.entries(apiError.errors).forEach(([field, messages]) => {
      console.error(`${field}: ${messages.join(', ')}`)
    })
  }
}
\`\`\`

### Component-Level Error Handling

\`\`\`typescript
function ProductList() {
  const { products, error } = useProducts()

  if (error) {
    return <ErrorMessage message={error} />
  }

  return <ProductGrid products={products} />
}
\`\`\`

## State Management

### Authentication State

\`\`\`typescript
// Global auth state via useAuth hook
const { user, isAuthenticated, login, logout } = useAuth()
\`\`\`

### Product State

\`\`\`typescript
// Per-component state with hooks
const { products, filters, updateFilters } = useProducts()
\`\`\`

### Cart State (existing CartContext)

\`\`\`typescript
import { useCart } from '@/contexts/CartContext'

const { items, addToCart, removeFromCart } = useCart()
\`\`\`

## Protected Routes

### Page-Level Protection

\`\`\`tsx
import { ProtectedRoute } from '@/components/ProtectedRoute'

export default function SellerDashboard() {
  return (
    <ProtectedRoute requireRole="seller">
      <DashboardContent />
    </ProtectedRoute>
  )
}
\`\`\`

### Component-Level Protection

\`\`\`tsx
function ProductActions({ product }) {
  const { isSeller } = useAuth()

  return (
    <>
      {isSeller && (
        <Button onClick={() => editProduct(product)}>
          Edit Product
        </Button>
      )}
    </>
  )
}
\`\`\`

## API Endpoints Mapping

### Products

| Frontend Method | Backend Endpoint | Auth Required |
|----------------|------------------|---------------|
| `ProductService.getProducts()` | `GET /api/products` | No |
| `ProductService.getProduct(id)` | `GET /api/products/:id` | No |
| `ProductService.createProduct()` | `POST /api/products` | Seller/Admin |
| `ProductService.updateProduct()` | `PUT /api/products/:id` | Seller/Admin |
| `ProductService.deleteProduct()` | `DELETE /api/products/:id` | Seller/Admin |

### Auth

| Frontend Method | Backend Endpoint | Auth Required |
|----------------|------------------|---------------|
| `AuthService.login()` | `POST /api/auth/login` | No |
| `AuthService.register()` | `POST /api/auth/register` | No |
| `AuthService.getCurrentUser()` | `GET /api/auth/me` | Yes |
| `AuthService.updateProfile()` | `PUT /api/auth/profile` | Yes |

## Performance Optimization

### Image Optimization

\`\`\`typescript
// Use Cloudinary transformations
const optimizedUrl = CloudinaryService.getOptimizedImageUrl(
  publicId,
  { width: 800, height: 600, quality: 'auto', format: 'webp' }
)
\`\`\`

### Request Caching

\`\`\`typescript
// Cache GET requests (future enhancement)
import { cache } from 'react'

export const getCachedProducts = cache(async () => {
  return ProductService.getProducts()
})
\`\`\`

## Testing

### Unit Tests

\`\`\`typescript
// services/product.service.test.ts
import { ProductService } from './product.service'
import apiClient from '@/lib/api-client'

jest.mock('@/lib/api-client')

describe('ProductService', () => {
  it('fetches products', async () => {
    const mockProducts = [{ _id: '1', name: 'Test' }]
    apiClient.get.mockResolvedValue({ data: { data: mockProducts }})

    const result = await ProductService.getProducts()
    expect(result.data).toEqual(mockProducts)
  })
})
\`\`\`

### Integration Tests

\`\`\`typescript
// Cypress E2E test
describe('Product Management', () => {
  it('creates a product', () => {
    cy.login('seller@example.com', 'password')
    cy.visit('/products/create')
    cy.get('[name="name"]').type('New Product')
    cy.get('[name="price"]').type('2500')
    cy.get('button[type="submit"]').click()
    cy.contains('Product created successfully')
  })
})
\`\`\`

## Debugging

### Enable Request Logging

\`\`\`typescript
// lib/api-client.ts
apiClient.interceptors.request.use((config) => {
  console.log('API Request:', config.method?.toUpperCase(), config.url)
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data)
    return response
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data)
    return Promise.reject(error)
  }
)
\`\`\`

### Network Tab

Use browser DevTools Network tab to inspect:
- Request headers (Authorization token)
- Request payload
- Response status and data
- Response time

## Production Considerations

1. **Environment Variables**: Use different API URLs for dev/staging/production
2. **CORS**: Configure backend to accept requests from your domain
3. **Rate Limiting**: Implement on backend and handle 429 responses
4. **Security**: 
   - Use HTTPS in production
   - Implement CSRF protection
   - Validate all inputs
   - Sanitize user data
5. **Monitoring**: Add error tracking (Sentry, LogRocket)
6. **CDN**: Use Cloudinary CDN for images
7. **Caching**: Implement Redis caching on backend

## Common Issues & Solutions

### Issue: 401 Unauthorized

**Solution**: Check token expiration, implement refresh token flow

### Issue: CORS errors

**Solution**: Configure backend CORS middleware:
\`\`\`javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
\`\`\`

### Issue: Image upload fails

**Solution**: 
- Verify Cloudinary credentials
- Check file size limits
- Ensure upload preset is unsigned or signed correctly

### Issue: Slow API responses

**Solution**:
- Implement pagination
- Add database indexes
- Use caching
- Optimize queries

## Next Steps

1. Implement order management integration
2. Add real-time features (WebSocket)
3. Implement search with Elasticsearch
4. Add payment gateway integration
5. Set up CI/CD pipeline
