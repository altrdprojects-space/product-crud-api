# Product CRUD API

A RESTful API built with **Node.js** and **Express.js**. It supports creating, reading, updating, and deleting products using in-memory storage.

## Requirements

- Node.js 18 or newer
- npm

## Installation

```bash
git clone https://github.com/altrdprojects-space/product-crud-api.git
cd product-crud-api
npm install
npm run dev
```

The API runs at `http://localhost:3000` by default.

## Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/products` | Create a product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get a product by ID |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Example request

Create a product with `POST /api/products`:

```json
{
  "name": "Wireless Mouse",
  "description": "A rechargeable wireless mouse",
  "price": 25.99,
  "category": "Electronics"
}
```

The API generates a unique ID and creation timestamp for each product. Use the returned ID in the URL when retrieving, updating, or deleting that product.

## Storage

Products are stored in a JavaScript array in memory. **All product data is cleared when the server stops or restarts.** No database is required for this assignment.

## Error handling

The API returns appropriate HTTP status codes, including:

- `201` for successful creation
- `200` for successful reads, updates, and deletion
- `400` for invalid request data
- `404` when a product or route is not found
- `500` for unexpected server errors
