import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm/TaskForm'
import TaskList from './components/TaskList/TaskList'
import TaskFilter from './components/TaskFilter/TaskFilter'
import { getAllTasks } from './services/api'

function App() {

  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('')

  const fetchTasks = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await getAllTasks(filter)
      if (response.data) {
        setTasks(response.data)
      }
    } catch (err) {
      setError('Failed to fetch tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [filter])

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
  }

  const handleTaskAdded = () => {
    fetchTasks()
  }

  const handleTaskUpdated = () => {
    fetchTasks()
  }

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h1>Task Management System</h1>
        <p className="text-muted">Manage your tasks efficiently</p>
      </div>

      <TaskForm onTaskAdded={handleTaskAdded} />

      <TaskFilter onFilterChange={handleFilterChange} activeFilter={filter} />

      {loading && (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && <TaskList tasks={tasks} onTaskUpdated={handleTaskUpdated} />}
    </div>
  )
}

export default App
