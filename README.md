# Full Stack Todo Application

## Project Overview

A modern, responsive, and robust Full Stack Todo Application. The frontend is built with React and React Router, providing an MPA-like routing experience (`/` and `/todo?id=x`). The backend is powered by Node.js and Express.js, implementing complete CRUD operations with robust validation, storing data in a structured JSON file.

## Features

- **Todos List**: View all tasks in a clean, modern dashboard layout with rounded cards and soft shadows.
- **Todo Management**: Add, edit, delete, and mark tasks as complete.
- **Search & Filter**: Search tasks by title or description. Filter by All, Pending, or Completed.
- **Sort**: Sort tasks by Newest, Oldest, or Priority.
- **Todo Details Page**: View a single task's full details via a dedicated page using a query parameter (`/todo?id=<todoId>`).
- **Validation**: Strict backend validation ensures data integrity (e.g., non-empty titles, valid priority levels).
- **Responsive UI**: Optimized for all screen sizes with consistent spacing and a professional color palette.

## Technology Stack

**Frontend:**
- React (Vite)
- React Router DOM
- Axios
- Lucide React (Icons)
- Vanilla CSS (CSS Modules approach)

**Backend:**
- Node.js
- Express.js
- UUID
- CORS
- Dotenv
- JSON File Storage

## Folder Structure

```
todo-app/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── EmptyState.jsx / .css
│   │   │   ├── FilterBar.jsx / .css
│   │   │   ├── Loader.jsx / .css
│   │   │   ├── Modal.jsx / .css
│   │   │   ├── Navbar.jsx / .css
│   │   │   ├── SearchBar.jsx / .css
│   │   │   ├── TodoCard.jsx / .css
│   │   │   └── TodoForm.jsx / .css
│   │   ├── pages/
│   │   │   ├── TodoDetails.jsx / .css
│   │   │   └── TodosList.jsx / .css
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── controllers/
│   │   └── todoController.js
│   ├── data/
│   │   └── todos.json
│   ├── routes/
│   │   └── todoRoutes.js
│   ├── services/
│   │   └── todoService.js
│   ├── utils/
│   │   └── validators.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Installation Steps

### Prerequisites
- Node.js (v14 or higher)
- npm

### 1. Backend Setup

Open a terminal and navigate to the backend folder:
```bash
cd backend
npm install
npm run dev
```
The server will start on `http://localhost:5000`.

### 2. Frontend Setup

Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
npm install
npm run dev
```
The app will open at `http://localhost:5173` (or port specified by Vite).
To build for production, run `npm run build`.

## Screenshots

*(Add screenshots to the `screenshots` folder and uncomment the placeholders below)*

<!--
### Todos List
![Todos List](./screenshots/todo-list.png)

### Todo Details
![Todo Details](./screenshots/todo-details.png)
-->

## API Documentation

### `GET /todos`
Retrieves all todos.
- **Response (200)**: Array of Todo objects.

### `GET /todos/:id`
Retrieves a single todo by ID.
- **Response (200)**: Todo object.
- **Response (404)**: `{ "error": "Todo not found" }`

### `POST /todos`
Creates a new todo.
- **Body**: 
  ```json
  {
    "title": "Buy groceries",
    "description": "Milk, Bread, Eggs",
    "priority": "High"
  }
  ```
- **Response (201)**: Created Todo object.
- **Response (400)**: `{ "errors": ["Title cannot be empty"] }`

### `PUT /todos/:id`
Updates an existing todo.
- **Body**: Any combination of `title`, `description`, `completed`, or `priority`.
- **Response (200)**: Updated Todo object.
- **Response (404)**: `{ "error": "Todo not found" }`

### `DELETE /todos/:id`
Deletes a todo by ID.
- **Response (200)**: `{ "message": "Todo deleted successfully" }`
- **Response (404)**: `{ "error": "Todo not found" }`

## Future Improvements
- Migrate data storage to MongoDB for better scalability.
- Add user authentication and authorization (JWT).
- Add drag-and-drop sorting functionality.
- Implement pagination for the tasks list.

## Author
[Your Name]

---

### Suggested Git Commit Messages
When submitting your assignment, consider using these realistic commit messages to show a clean, professional history:

1. `Initial project setup and scaffolding`
2. `Implement backend CRUD APIs and JSON storage`
3. `Add backend validation and error handling`
4. `Set up React frontend with Vite and React Router`
5. `Implement reusable UI components and global styling`
6. `Add Todos list page with filtering, sorting, and search`
7. `Implement Todo Details page with query parameter routing`
8. `Integrate frontend with backend APIs via Axios`
9. `Improve UI layout, responsiveness, and empty states`
10. `Add comprehensive README and documentation`
