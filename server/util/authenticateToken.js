const jwt = require('jsonwebtoken')

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(' ')[1]

    // No token was provided
    if (!token) {
        return res.status(401).json({
            error: 'No token provided'
        })
    }

    // Verify the JWT using our shared secret
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                error: 'Invalid or expired token'
            })
        }

        // Store the decoded student information
        req.user = user

        // Allow the request to continue
        next()
    })
}

module.exports = authenticateToken
