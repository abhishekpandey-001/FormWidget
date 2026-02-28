import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

const Register = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { signUp } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Check passwords match
    if (password !== confirmPassword) {
      return setError('Passwords do not match')
    }
    setLoading(true)

    
    try {
      await signUp(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }

  };

  return (
    <div className="min-h-screen bg-[#DAF1DE] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-[#0B2B26] p-8 shadow-xl transition hover:bg-[#163832]">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-[#DAF1DE]">
            Create your account ✨
          </h1>
          <p className="mt-1 text-sm text-[#8EB69B]">
            Start building embeddable forms in minutes
          </p>
        </div>


        {/* Special case for handling the error on form submit */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-500/20 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}


        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[#DAF1DE]">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="yourname@example.com"
              className="w-full rounded-lg border border-white/10 bg-[#051F20] px-3 py-2 text-[#DAF1DE] placeholder-[#8EB69B]/70 focus:outline-none focus:ring-2 focus:ring-[#8EB69B]/50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-[#DAF1DE]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-white/10 bg-[#051F20] px-3 py-2 text-[#DAF1DE] placeholder-[#8EB69B]/70 focus:outline-none focus:ring-2 focus:ring-[#8EB69B]/50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-[#DAF1DE]">
              Confirm Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-white/10 bg-[#051F20] px-3 py-2 text-[#DAF1DE] placeholder-[#8EB69B]/70 focus:outline-none focus:ring-2 focus:ring-[#8EB69B]/50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-lg bg-[#235347] py-2.5 font-medium text-[#DAF1DE] transition hover:bg-[#163832] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-[#8EB69B]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-[#DAF1DE] hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;