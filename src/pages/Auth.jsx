import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, User, ArrowRight, Code, Globe } from 'lucide-react'
import { useAuthStore } from '../store/useUserStore'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import Button from '../components/ui/Button'

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      login({ name: 'Jane Doe', email: 'jane@example.com', role: 'customer' })
      setLoading(false)
      toast.success(isLogin ? 'Welcome back!' : 'Account created successfully!')
      navigate('/profile')
    }, 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container-custom py-20 flex justify-center items-center min-h-[80vh]"
    >
      <div className="w-full max-w-md bg-card border rounded-3xl p-8 md:p-12 shadow-xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-heading font-bold mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-muted-foreground">
            {isLogin ? 'Login to your account to continue' : 'Sign up for a better shopping experience'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full bg-muted/50 border-none rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-muted/50 border-none rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-muted/50 border-none rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          {isLogin && (
            <div className="text-right">
              <button type="button" className="text-xs text-primary hover:underline font-bold">
                Forgot Password?
              </button>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full h-14 space-x-2" 
            disabled={loading}
          >
            {loading ? (
              <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>{isLogin ? 'Login' : 'Sign Up'}</span>
                <ArrowRight size={18} />
              </>
            )}
          </Button>
        </form>

        <div className="mt-8 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-muted"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <Button variant="outline" className="h-12 space-x-2">
            <Globe size={18} />
            <span>Google</span>
          </Button>
          <Button variant="outline" className="h-12 space-x-2">
            <Code size={18} />
            <span>GitHub</span>
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </motion.div>
  )
}

export default Auth
