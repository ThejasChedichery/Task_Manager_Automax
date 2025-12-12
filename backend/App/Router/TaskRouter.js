const express = require('express')
const Router = express.Router()

const { CreateTask, GetAllTasks, GetTaskById, UpdateTask, DeleteTask } = require('../Controller/TaskController')

Router.post('/', CreateTask)
Router.get('/', GetAllTasks)
Router.get('/:id', GetTaskById)
Router.put('/:id', UpdateTask)
Router.delete('/:id', DeleteTask)

module.exports = Router
