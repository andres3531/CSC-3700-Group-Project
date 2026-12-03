import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [isPending, setIsPending] = useState(false)

    const navigate = useNavigate()
    const AUTH_URL = import.meta.env.VITE_AUTH_URL

    async function handleSubmit(e) {
        e.preventDefault()
        setError(null)
        setIsPending(true)

        try {
            const res = await fetch(`${AUTH_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ userName, password })
            })

            const data = await res.json()

            if (!res.ok) {
                setError(data.error || 'Login failed')
                return
            }

            // Save JWT for future protected API requests
            localStorage.setItem('accessToken', data.accessToken)

            // Redirect to Course Scheduler
            navigate('/', { replace: true })

        } catch (err) {
            setError('Cannot reach the authentication server')
        } finally {
            setIsPending(false)
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: 400 }}>
            <h2 className="mb-4">Student Login</h2>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                        type="text"
                        className="form-control"
                        value={userName}
                        onChange={e => setUserName(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={isPending}
                >
                    {isPending ? 'Logging in...' : 'Log In'}
                </button>
            </form>
        </div>
    )
}

export default LoginPage
