import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const AdminLogin = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const navigate = useNavigate()
    const { login } = useAuth()

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const result = await login(email, password)

        if (result.success) {
            navigate('/admin')
        } else {
            setError(result.error || "Invalid credentials")
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-[#050a14] flex items-center justify-center p-4">
            <div className="glass-card w-full max-w-md p-8 rounded-2xl border border-white/10 shadow-2xl">
                <h2 className="text-3xl font-bold text-white text-center mb-8">Admin Access</h2>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-stardroid-silver text-sm mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-[#112240] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stardroid-purple transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-stardroid-silver text-sm mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#112240] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stardroid-purple transition-colors"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-lg bg-stardroid-purple hover:bg-stardroid-violet text-white font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                    >
                        {loading ? 'Authenticating...' : 'Enter Dashboard'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AdminLogin
