# Task Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing tasks with create, read, update, and delete operations.

## Features

- Create new tasks with title, description, status, priority, and due date
- View all tasks in a card layout
- Update task status (pending, in-progress, completed)
- Delete tasks
- Filter tasks by status
- Responsive design using Bootstrap

## Tech Stack

**Frontend:**
- React 18
- Vite
- Bootstrap 5.3

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS

## Project Structure

```
project/
├── backend/
│   ├── App/
│   │   ├── Controller/
│   │   │   └── TaskController.js
│   │   ├── Model/
│   │   │   └── TaskModel.js
│   │   └── Router/
│   │       └── TaskRouter.js
│   ├── Utils/
│   │   └── DataBase.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm/
    │   │   │   └── TaskForm.jsx
    │   │   ├── TaskList/
    │   │   │   └── TaskList.jsx
    │   │   └── TaskFilter/
    │   │       └── TaskFilter.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```
PORT=5000
MONGO_URL=mongodb://localhost:27017/taskmanager
```

## Prerequisites

Before running this project, make sure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)
- npm or yarn

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string

5. Start the backend server:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend application will run on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create a new task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks?status=pending | Get tasks filtered by status |
| GET | /api/tasks/:id | Get a single task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Task Schema

```javascript
{
  title: String (required),
  description: String,
  status: Enum ['pending', 'in-progress', 'completed'] (default: 'pending'),
  priority: Enum ['low', 'medium', 'high'] (default: 'medium'),
  dueDate: Date,
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Usage

1. **Create a Task:** Fill out the form at the top of the page with task details and click "Create Task"
2. **View Tasks:** All tasks are displayed in card format below the form
3. **Filter Tasks:** Use the filter buttons to view tasks by status (All, Pending, In Progress, Completed)
4. **Update Status:** Use the dropdown in each task card to change its status
5. **Delete Task:** Click the "Delete" button on a task card to remove it

## Error Handling

- Backend includes proper error handling with appropriate HTTP status codes
- Frontend displays error messages to users when operations fail
- Input validation on the backend ensures data integrity

## Development Notes

- Backend uses modular architecture with separate layers for routes, controllers, and models
- Frontend uses component-based architecture
- API calls are separated in a service layer for cleaner code
- Bootstrap is used for responsive and clean UI design
- Loading states are implemented for better user experience

## Future Enhancements

- User authentication and authorization
- Task search functionality
- Task categories or tags
- Due date reminders
- Pagination for large task lists
- Edit task details (not just status)

## License

This project is created for educational purposes as part of a coding assessment.
