const TaskData = require('../Model/TaskModel')

// create task
const CreateTask = async (req, res) => {
    try {
        if (!req.body.title) {
            return res.status(400).send({ message: 'Title is required' })
        }

        let data = new TaskData(req.body)
        const saveTask = await data.save()
        res.status(201).send({ message: "Task created successfully", data: saveTask })
    } catch (err) {
        res.status(500).send({ message: 'Cannot create task', error: err.message })
    }
}

// get all tasks
const GetAllTasks = async (req, res) => {
    try {
        const { status } = req.query
        const query = {}

        if (status) {
            query.status = status
        }

        const tasks = await TaskData.find(query).sort({ createdAt: -1 })
        res.status(200).send({
            message: "Tasks fetched successfully",
            data: tasks
        })

    } catch (error) {
        res.status(500).send({ message: 'Cannot fetch tasks', error: error.message })
    }
}

// get task by id
const GetTaskById = async (req, res) => {
    try {
        const task = await TaskData.findById(req.params.id)
        if (task) {
            res.status(200).send({ message: "Task fetched successfully", data: task })
        } else {
            res.status(404).send({ message: "Task not found" })
        }
    } catch (error) {
        res.status(500).send({ message: 'Cannot fetch task', error: error.message })
    }
}

// update task
const UpdateTask = async (req, res) => {
    try {
        const updateTask = await TaskData.findByIdAndUpdate(req.params.id, req.body, { new: true })

        if (updateTask) {
            res.status(200).send({ message: "Task updated successfully", data: updateTask })
        } else {
            res.status(404).send({ message: "Task not found" })
        }

    } catch (err) {
        res.status(500).send({ message: 'Cannot update task', error: err.message })
    }
}

// delete task
const DeleteTask = async (req, res) => {
    try {
        const deleteTask = await TaskData.findByIdAndDelete(req.params.id)

        if (deleteTask) {
            res.status(200).send({ message: "Task deleted successfully" })
        } else {
            res.status(404).send({ message: "Task not found" })
        }

    } catch (err) {
        res.status(500).send({ message: 'Cannot delete task', error: err.message })
    }
}

module.exports = { CreateTask, GetAllTasks, GetTaskById, UpdateTask, DeleteTask }
