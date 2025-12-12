const API_URL = 'http://localhost:5000/api/tasks'

export const getAllTasks = async (status = '') => {
    try {
        const url = status ? `${API_URL}?status=${status}` : API_URL
        const response = await fetch(url)
        const data = await response.json()
        return data
    } catch (error) {
        throw error
    }
}

export const getTaskById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`)
        const data = await response.json()
        return data
    } catch (error) {
        throw error
    }
}

export const createTask = async (taskData) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        })
        const data = await response.json()
        return data
    } catch (error) {
        throw error
    }
}

export const updateTask = async (id, taskData) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        })
        const data = await response.json()
        return data
    } catch (error) {
        throw error
    }
}

export const deleteTask = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })
        const data = await response.json()
        return data
    } catch (error) {
        throw error
    }
}
