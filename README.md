# Khmer Taste

Khmer Taste is a full-stack responsive restaurant website for Khmer food, built with a separate static frontend and Node.js + Express + MySQL backend.

## Project Structure

```text
Project/
|-- frontend/
|   |-- index.html
|   |-- about.html
|   |-- menu.html
|   |-- food-detail.html
|   |-- contact.html
|   |-- login.html
|   |-- cart.html
|   |-- checkout.html
|   |-- admin.html
|   `-- assets/
|       |-- css/style.css
|       `-- js/app.js
|-- backend/
|   |-- package.json
|   |-- .env.example
|   |-- server.js
|   `-- src/
|       |-- config/db.js
|       |-- controllers/
|       |-- middleware/
|       `-- routes/
|-- database/
|   `-- khmer_taste.sql
`-- README.md
```

## Features

- Responsive multi-page frontend with Bootstrap 5
- Khmer-inspired gold, brown, and red design system
- Food search, category filter, reviews, hover effects, and dark mode toggle
- Login and register UI with JWT-ready API integration
- Shopping cart and checkout flow with payment mockup
- Admin dashboard for food management
- Express REST API for auth, foods, orders, and admin stats
- MySQL schema for users, admins, foods, orders, and order_items

## Frontend Pages

- Home page
- About Us page
- Food Menu page
- Food Detail page
- Contact page
- Login/Register page
- Shopping Cart page
- Checkout page
- Admin Dashboard page

## API Routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Foods

- `GET /api/foods`
- `GET /api/foods/:id`
- `POST /api/foods`
- `PUT /api/foods/:id`
- `DELETE /api/foods/:id`

### Orders

- `GET /api/orders`
- `POST /api/orders`
- `PUT /api/orders/:id/status`

### Admin

- `GET /api/admin/dashboard`

## Installation

### 1. Import the database

Run the SQL file in your MySQL client:

```sql
SOURCE path/to/database/khmer_taste.sql;
```

### 2. Configure the backend

Copy `backend/.env.example` to `backend/.env`, then update your MySQL credentials and JWT secret.

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Run the backend

```bash
cd backend
npm run dev
```

The API will start on `http://localhost:5000`.

### 5. Run the frontend

You can open `frontend/index.html` directly in a browser, or serve it with a simple static server for cleaner local development.

Example with VS Code Live Server or any local static server:

```bash
cd frontend
# serve this folder with your preferred static server
```

## Default Admin Login

- Email: `admin@khmertaste.com`
- Password: `admin123`

## Notes

- The frontend uses the live API when available.
- If the API is not running yet, the UI falls back to built-in demo data so the pages still look complete.
- Admin-only food create, edit, and delete routes require a valid admin JWT token.
