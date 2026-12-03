require('dotenv').config()

const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('./util/database')

const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())


// REGISTER: Create a new student account
app.post('/register', async (req, res) => {
    const { userName, password } = req.body

    if (!userName || !password) return res.status(400).json({error: 'userName and password are required'})


    try {
        // Hash the password before saving it to MySQL
        const hash = await bcrypt.hash(password, 10)

        await pool.query(
            'INSERT INTO users (username, password_hash) VALUES (?, ?)',
            [userName, hash]
        )

        res.status(201).json({ message: 'User created' })

    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                error: 'Username already taken'
            })
        }

        console.error(err)
        res.status(500).json({ error: 'Registration failed' })
    }
})


// LOGIN: Verify credentials and return a JWT
app.post('/login', async (req, res) => {
    const { userName, password } = req.body

    if (!userName || !password) return res.status(400).json({error: 'userName and password are required'})

    try {
        // Find the student in MySQL
        const [rows] = await pool.query(
            'SELECT id, username, password_hash FROM users WHERE username = ?',
            [userName]
        )

        if (rows.length === 0) {
            return res.status(401).json({ error: 'Unknown user' })
        }

        const user = rows[0]

        // Comparing entered password against the stored hash
        const match = await bcrypt.compare(password, user.password_hash)

        if (!match) {
            return res.status(401).json({ error: 'Invalid password' })
        }

        // Create a signed token with this student's ID and username
        const accessToken = jwt.sign(
            { id: user.id, name: user.username },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '1h' }
        )

        res.json({ accessToken })

    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Login failed' })
    }
})


const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
    console.log(`AuthServer running on port ${PORT}`)
})
