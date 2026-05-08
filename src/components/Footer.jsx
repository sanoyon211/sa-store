import { Link } from 'react-router-dom'
import { MessageCircle, Send, Camera, Video, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-muted mt-20 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-heading font-bold text-primary tracking-tighter">
              SA STORE
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Elevate your lifestyle with our curated collection of premium products. Quality, style, and innovation at your fingertips.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors"><MessageCircle size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Send size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Camera size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Video size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">Shop All</Link></li>
              <li><Link to="/category/Electronics" className="text-sm text-muted-foreground hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/category/Apparel" className="text-sm text-muted-foreground hover:text-primary transition-colors">Apparel</Link></li>
              <li><Link to="/wishlist" className="text-sm text-muted-foreground hover:text-primary transition-colors">Wishlist</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Customer Service</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Track Order</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Newsletter</h4>
            <p className="text-sm text-muted-foreground">Subscribe to get special offers and once-in-a-lifetime deals.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-background border border-input px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-r-md hover:bg-primary-dark transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-muted-foreground/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © 2026 SA STORE E-Commerce. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
