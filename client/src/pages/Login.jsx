import { useState } from "react";
import { Link, Navigate,useLocation } from "react-router";
import { UseAuth } from "../context/useAuth";

export default function Login() {
    const { user, login } = UseAuth()
    const location = useLocation()

    const from  = location.state?.from?.pathname || "/"
    
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false)

    if (user) return <Navigate to="/" replace />

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")
        setSubmitting(true)
        try {
            await login(email, password)
        } catch (err) {
            setError(err.message)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <section>
            <h1>Log in</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />
                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={submitting}>
                    {submitting?"Logging in...":"log in"}
                </button>
            </form>
            <p>
                New here? <Link to="/register">Create an account</Link>
            </p>
        </section>
    )
}