# Algolia Go Next.js Integration

A full-stack e-commerce application demonstrating secure integration between Algolia Search, Go backend, and Next.js frontend. Features instant search, faceted filtering, and a modern shopping cart experience.

## 🌟 Features

- **Secure Architecture**: All Algolia credentials stored server-side, frontend only communicates with backend API
- **Instant Search**: Fast, typo-tolerant search powered by Algolia
- **Faceted Filtering**: Filter products by category, brand, and availability with real-time counts
- **Shopping Cart**: Persistent cart with Zustand state management and localStorage
- **Responsive Design**: Fixed viewport layout with Bootstrap 5
- **Type-Safe**: Full TypeScript support in frontend
- **RESTful API**: Clean Go backend with Gin framework

## 🏗️ Architecture

### Backend (Go + Gin)
- **Framework**: Gin - Fast HTTP web framework
- **Search**: Algolia Go SDK v4
- **Architecture**: Clean separation with handlers, services, models, and middleware
- **Features**:
  - RESTful API endpoints
  - CORS configuration
  - Algolia search proxy with faceting
  - Product and movie search endpoints

### Frontend (Next.js 14+ with App Router)
- **Framework**: Next.js 14+ with App Router and TypeScript
- **Styling**: Bootstrap 5 with React Bootstrap components
- **State Management**: Zustand for cart state with localStorage persistence
- **Features**:
  - Server and client components
  - Fixed viewport layout (no page scrolling)
  - Responsive product grid (5 per row on large screens)
  - Category-based navigation
  - Real-time search and filtering

## 📁 Project Structure

```
algolia-go-nextjs-integration/
├── backend/
│   ├── config/          # Configuration management
│   ├── handlers/        # HTTP request handlers
│   ├── middleware/      # CORS and other middleware
│   ├── models/          # Data models
│   ├── routes/          # Route definitions
│   ├── services/        # Business logic (Algolia service)
│   ├── scripts/         # Utility scripts (seed data, configure index)
│   ├── main.go          # Application entry point
│   ├── go.mod           # Go dependencies
│   └── .env             # Environment variables (DO NOT COMMIT)
│
└── frontend/
    ├── app/             # Next.js App Router pages
    │   ├── layout.tsx   # Root layout with sidebar
    │   ├── page.tsx     # Home page
    │   └── shop/        # Shop pages
    ├── components/      # React components
    │   ├── layout/      # Layout components (Header, SideMenu)
    │   ├── shop/        # Shop components (ProductGrid, ProductCard)
    │   └── cart/        # Cart components
    ├── lib/             # Utility functions (API client)
    ├── store/           # Zustand stores (cart)
    ├── types/           # TypeScript type definitions
    └── .env.local       # Frontend environment variables
```

## 🚀 Getting Started

### Prerequisites

- **Go** 1.25.5 or higher
- **Node.js** 18+ and npm
- **Algolia Account** with API keys

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install Go dependencies:**
   ```bash
   go mod download
   ```

3. **Create `.env` file:**
   ```env
   PORT=8080
   ALGOLIA_APP_ID=your_app_id
   ALGOLIA_API_KEY=your_api_key
   ALGOLIA_PRODUCTS_INDEX=shop_products
   ALGOLIA_MOVIES_INDEX=algolia_movie_sample_dataset
   FRONTEND_URL=http://localhost:3000
   ```

4. **Seed product data:**
   ```bash
   go run scripts/seed_products.go
   ```

5. **Configure Algolia index (enable faceting):**
   ```bash
   go run scripts/configure_index.go
   ```

6. **Start the server:**
   ```bash
   go run main.go
   ```
   Server will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```
   Application will be available at `http://localhost:3000`

## 📡 API Endpoints

### Products
- `GET /api/v1/products` - List all products
- `GET /api/v1/products/:id` - Get product by ID
- `POST /api/v1/products` - Create product

### Movies
- `GET /api/v1/movies` - List all movies
- `GET /api/v1/movies/:id` - Get movie by ID

### Search
- `GET /api/v1/search/products?q={query}&filters={filters}&page={page}&hitsPerPage={limit}`
  - Query parameters:
    - `q` - Search query (optional)
    - `filters` - Algolia filter string (e.g., `category:"Electronics"`)
    - `page` - Page number (0-indexed)
    - `hitsPerPage` - Results per page (1-100)
  - Returns: Search results with facets for filtering

- `GET /api/v1/search/movies?q={query}&filters={filters}&page={page}&hitsPerPage={limit}`

### Health Check
- `GET /health` - Server health status

## 🔧 Configuration

### Algolia Index Configuration

The `shop_products` index is configured with:
- **Searchable Attributes**: name, description, brand, category
- **Facets**: category, brand, tags, inStock
- **Custom Ranking**: rating (desc), reviewCount (desc)

Run `go run scripts/configure_index.go` to apply these settings.

### Sample Data

The seed script creates 25 sample products across 5 categories:
- Electronics (5 products)
- Clothing (5 products)
- Books (5 products)
- Home & Garden (5 products)
- Sports (5 products)

## 🔐 Security Features

- ✅ Algolia credentials stored server-side only
- ✅ Frontend communicates exclusively with backend API
- ✅ No sensitive data exposed to browser
- ✅ CORS properly configured
- ✅ Backend acts as secure proxy to Algolia

## 🎨 UI Features

- **Fixed Viewport Layout**: No page-level scrolling, all content scrolls within containers
- **Side Navigation**: Fixed sidebar with Home and Shop tabs
- **Product Grid**: Responsive grid (1-5 columns based on screen size)
- **Faceted Search**: Real-time filtering with facet counts
- **Shopping Cart**: Persistent cart with add/remove functionality
- **Search Bar**: Instant search with backend integration
- **Pagination**: Navigate through search results

## 🛠️ Tech Stack

### Backend
- Go 1.25.5
- Gin Web Framework
- Algolia Go SDK v4
- godotenv for environment variables
- CORS middleware

### Frontend
- Next.js 14+ (App Router)
- React 19
- TypeScript 5
- Bootstrap 5
- React Bootstrap
- Zustand (State Management)
- Bootstrap Icons

## 📝 Environment Variables

### Backend (`.env`)
```env
PORT=8080
ALGOLIA_APP_ID=<your_app_id>
ALGOLIA_API_KEY=<your_admin_api_key>
ALGOLIA_PRODUCTS_INDEX=shop_products
ALGOLIA_MOVIES_INDEX=algolia_movie_sample_dataset
FRONTEND_URL=http://localhost:3000
```

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
```

⚠️ **Important**: Never commit `.env` or `.env.local` files to version control. Add them to `.gitignore`.

## 🧪 Testing

### Backend API Testing
```bash
# Health check
curl http://localhost:8080/health

# List products
curl http://localhost:8080/api/v1/products

# Search products
curl "http://localhost:8080/api/v1/search/products?q=phone&hitsPerPage=5"

# Filter by category
curl "http://localhost:8080/api/v1/search/products?filters=category:\"Electronics\""
```

## 📦 Building for Production

### Backend
```bash
cd backend
go build -o server main.go
./server
```

### Frontend
```bash
cd frontend
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Mario Alexandru Dan**
- GitHub: [@MarioAlexandruDan](https://github.com/MarioAlexandruDan)

## 🙏 Acknowledgments

- [Algolia](https://www.algolia.com/) for the powerful search API
- [Gin](https://gin-gonic.com/) for the excellent Go web framework
- [Next.js](https://nextjs.org/) for the React framework
- [Bootstrap](https://getbootstrap.com/) for the UI components

---

⭐ If you find this project helpful, please consider giving it a star!
