import { useState } from 'react'
import { updateTask, deleteTask } from '../../services/api'

function TaskList({ tasks, onTaskUpdated }) {

    const [loading, setLoading] = useState(false)

    const handleStatusChange = async (id, newStatus) => {
        setLoading(true)
        try {
            await updateTask(id, { status: newStatus })
            onTaskUpdated()
        } catch (error) {
            alert('Failed to update task')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            setLoading(true)
            try {
                await deleteTask(id)
                onTaskUpdated()
            } catch (error) {
                alert('Failed to delete task')
            } finally {
                setLoading(false)
            }
        }
    }

    const formatDate = (date) => {
        if (!date) return 'No due date'
        return new Date(date).toLocaleDateString()
    }

    const getPriorityBadge = (priority) => {
        const badges = {
            low: 'bg-success',
            medium: 'bg-warning',
            high: 'bg-danger'
        }
        return badges[priority] || 'bg-secondary'
    }

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-secondary',
            'in-progress': 'bg-info',
            completed: 'bg-success'
        }
        return badges[status] || 'bg-secondary'
    }

    if (tasks.length === 0) {
        return (
            <div className="alert alert-info">
                <p>No tasks found</p>
            </div>
        )
    }

    return (
        <div className="row">
            {tasks.map((task) => (
                <div key={task._id} className="col-md-6 col-lg-4 mb-3">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title">{task.title}</h5>
                            <p className="card-text">{task.description}</p>
                            <div className="mb-2">
                                <span className={`badge ${getPriorityBadge(task.priority)} me-2`}>
                                    {task.priority}
                                </span>
                                <span className={`badge ${getStatusBadge(task.status)}`}>
                                    {task.status}
                                </span>
                            </div>
                            <p className="card-text">
                                <small className="text-muted">Due: {formatDate(task.dueDate)}</small>
                            </p>
                            <div className="mb-3">
                                <label className="form-label">Change Status</label>
                                <select
                                    className="form-select form-select-sm"
                                    value={task.status}
                                    onChange={(e) => handleStatusChange(task._id, e.target.value)}
                                    disabled={loading}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDelete(task._id)}
                                disabled={loading}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default TaskList
