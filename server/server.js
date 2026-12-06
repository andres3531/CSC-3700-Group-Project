require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN }))
app.use(express.json())
const coursesRouter = require('./routes/courses')
app.use('/api', coursesRouter)
const completionsRouter = require('./routes/completions')
app.use('/api', completionsRouter)


const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})