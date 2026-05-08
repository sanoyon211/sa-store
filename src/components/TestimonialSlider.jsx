import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  { name: 'Alex Johnson', role: 'Fashion Blogger', content: 'The quality of the products is unmatched. I love the minimalist aesthetic!', rating: 5 },
  { name: 'Sarah Miller', role: 'Interior Designer', content: 'The Home Decor collection completely transformed my living space. Highly recommend!', rating: 5 },
  { name: 'Michael Chen', role: 'Tech Enthusiast', content: 'The Nebula headphones are the best I have ever used. Clear sound and great battery.', rating: 4 },
]

const TestimonialSlider = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold">What Our Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card p-8 rounded-3xl border shadow-sm relative"
            >
              <Quote className="absolute top-6 right-6 text-primary/10" size={48} />
              <div className="flex mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} className={j < t.rating ? 'fill-accent text-accent' : 'text-muted'} />
                ))}
              </div>
              <p className="text-muted-foreground italic mb-6">"{t.content}"</p>
              <div>
                <h4 className="font-bold">{t.name}</h4>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialSlider
