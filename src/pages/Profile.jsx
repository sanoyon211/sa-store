import { motion } from 'framer-motion'
import { User, Package, Heart, LogOut, Settings, ChevronRight } from 'lucide-react'
import { useAuthStore } from '../store/useUserStore'
import { useNavigate, Navigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import Button from '../components/ui/Button'
import Breadcrumbs from '../components/Breadcrumbs'

const Profile = () => {
  const { user, isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()

  if (!isAuthenticated) {
    return <Navigate to="/auth" />
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const sections = [
    { icon: Package, title: 'My Orders', desc: 'Track, return or buy things again', link: '#' },
    { icon: Heart, title: 'Wishlist', desc: 'Your saved items', link: '/wishlist' },
    { icon: Settings, title: 'Account Settings', desc: 'Email, password and preferences', link: '#' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container-custom pb-20"
    >
      <Breadcrumbs />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 mb-12 bg-card border p-8 rounded-3xl">
          <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center text-4xl font-bold">
            {user.name.charAt(0)}
          </div>
          <div className="text-center md:text-left flex-grow">
            <h1 className="text-3xl font-heading font-bold">{user.name}</h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
          <Button variant="outline" className="space-x-2" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </Button>
        </div>

        {/* Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              onClick={() => section.link !== '#' && navigate(section.link)}
              className="bg-card border p-6 rounded-2xl flex items-center space-x-6 cursor-pointer hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <section.icon size={28} />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold">{section.title}</h3>
                <p className="text-sm text-muted-foreground">{section.desc}</p>
              </div>
              <ChevronRight size={20} className="text-muted-foreground" />
            </motion.div>
          ))}
        </div>

        {/* Recent Orders Mock */}
        <div className="mt-12 bg-card border rounded-3xl p-8">
          <h2 className="text-xl font-bold mb-6">Recent Orders</h2>
          <div className="flex flex-col items-center justify-center py-12 text-center bg-muted/30 rounded-2xl">
            <Package size={48} className="text-muted-foreground mb-4" />
            <p className="text-muted-foreground">You haven't placed any orders yet.</p>
            <Button variant="ghost" className="mt-4" onClick={() => navigate('/products')}>
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Profile
