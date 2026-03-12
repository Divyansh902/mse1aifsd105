# Library Management API

This backend application provides a RESTful API for managing books in a library. It uses Node.js, Express, MongoDB, and Mongoose.

## Installation

1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file with the following environment variables:
   ```
   PORT=5000
   MONGO_URI=<your-mongo-connection-string>
   ```
4. Start the server:
   ```bash
   npm run dev   # for development with nodemon
   npm start     # for production
   ```

## API Endpoints

All routes are available under the `/api/books` base path.

| Method | Endpoint                             | Description              |
|--------|--------------------------------------|--------------------------|
| POST   | `/api/books`                         | Add new book             |
| GET    | `/api/books`                         | Get all books            |
| GET    | `/api/books/:id`                     | Get book by id           |
| PUT    | `/api/books/:id`                     | Update book              |
| DELETE | `/api/books/:id`                     | Delete book              |
| GET    | `/api/books/search?title=xyz`        | Search book by title     |

### 📬 Postman request examples

1️⃣ **Add Book**

```
POST http://localhost:5000/api/books

Body (JSON):
{
  "title": "Deep Learning",
  "author": "Ian Goodfellow",
  "isbn": "9780262035613",
  "genre": "AI",
  "publisher": "MIT Press",
  "publicationYear": 2016,
  "totalCopies": 10,
  "availableCopies": 10,
  "shelfLocation": "A2",
  "bookType": "Circulating"
}
```

2️⃣ **Get All Books**

```
GET http://localhost:5000/api/books
```

3️⃣ **Get Book By ID**

```
GET http://localhost:5000/api/books/{book_id}
```

Example:
```
GET http://localhost:5000/api/books/65e3b8d1a2341c3
```

4️⃣ **Update Book**

```
PUT http://localhost:5000/api/books/{book_id}

Body (JSON):
{
  "availableCopies": 5
}
```

5️⃣ **Delete Book**

```
DELETE http://localhost:5000/api/books/{book_id}
```

6️⃣ **Search Book**

```
GET http://localhost:5000/api/books/search?title=deep
```

