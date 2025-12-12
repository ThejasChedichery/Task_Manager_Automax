const express = require('express')
const connectDataBase = require('./Utils/DataBase');
const cors = require('cors');
const TaskRouter = require('./App/Router/TaskRouter')

require('dotenv').config()

const app = express();
app.use(cors())
app.use(express.json())

// task router
app.use('/api/tasks', TaskRouter)

// connect to mongodb
connectDataBase()

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`server running on ${PORT}`))
