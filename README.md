# LinkSwift - Premium URL Shortener

> Minimal. Fast. Intentional. Built to scale without pretending it does from day one.

A sleek, local-first URL shortening service built with Node.js and Express, featuring a highly polished, glassmorphism frontend.

## ✨ Features

- **Zero DB Setup**: Uses a fast, in-memory Map backed by an asynchronous local JSON file flush.
- **O(1) Lookups**: Reads and idempotency checks happen entirely in-memory, making redirects practically instant.
- **Idempotency by Design**: Same URL always generates the same short code using deterministic SHA-256 hashing.
- **Premium UI**: A responsive, dark-mode glassmorphism interface with smooth micro-animations.
- **Built-in Security**: Includes per-IP rate limiting, Helmet.js for secure headers, and strict URL validation.

## 🛠 Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: Vanilla HTML/CSS/JS
- **Data Storage**: In-memory `Map` + Local JSON File (`data/urls.json`)
- **Dependencies**: 
  - `express` (Routing)
  - `express-validator` (Input sanitization)
  - `helmet` (Security headers)
  - `dotenv` (Environment variables)

## 🚀 How to Run Locally

1. **Clone or Download the repository**
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   *Note: This runs the app using `nodemon` which watches for file changes.*

4. **Open in Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔌 API Documentation

### 1. Shorten a URL
`POST /shorten`

**Request:**
```json
{
  "url": "https://github.com"
}
```

**Success Response (201 Created):**
```json
{
  "shortCode": "aB3kZ9p",
  "shortUrl": "http://localhost:3000/aB3kZ9p",
  "longUrl": "https://github.com",
  "expiresAt": null
}
```

**Error Response (422 Unprocessable Entity):**
```json
{
  "errors": [
    {
      "msg": "Only http:// and https:// URLs are accepted",
      "path": "url"
    }
  ]
}
```

### 2. Redirect
`GET /:code`

**Behavior:**
- Redirects (HTTP 302) to the original `longUrl` associated with the code.
- Returns HTTP 404 if the code doesn't exist or has expired.

## 🧠 Architecture Notes

- **ID Generation**: URLs are normalized and hashed via SHA-256, then converted to a Base62 7-character string. This avoids random collisions and ensures that redundant requests for the same long URL simply return the existing short URL.
- **Repository Pattern**: All data operations are routed through `src/repository/urlRepository.js`. Right now, it's a flat JSON file for portability, but it is architected so you can swap it for MongoDB or PostgreSQL without altering the business logic.
- **LRU Cache**: A lightweight, dependency-free Least Recently Used (LRU) cache sits in front of the in-memory maps to ensure absolute maximum speed for the hottest links.
