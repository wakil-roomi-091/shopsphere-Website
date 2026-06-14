import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { ToastContext } from '../../context/ToastContext'

function CTASection() {
  const navigate = useNavigate()
  const { showToast } = useContext(ToastContext)

  const handleSubscribe = () => {
    showToast('Thanks for subscribing! Check your email for 15% off.', 'success')
  }

  return (
    <section className="py-20 bg-charcoal">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-warm-white mb-4">
            Join Our Community
          </h2>
          <p className="text-warm-white/80 text-base leading-relaxed mb-8">
            Be the first to know about new arrivals, exclusive collections, and special offers.
            Subscribe for 15% off your first order.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleSubscribe}
              className="px-8 py-3 bg-gold text-charcoal text-sm font-bold tracking-wide uppercase rounded-md transition-all duration-300 hover:bg-gold-dark hover:-translate-y-0.5 hover:shadow-lg"
            >
              Subscribe Now
            </button>
            <button
              onClick={() => navigate('/collections')}
              className="px-8 py-3 bg-transparent border-2 border-warm-white text-warm-white text-sm font-bold tracking-wide uppercase rounded-md transition-all duration-300 hover:bg-warm-white hover:text-charcoal hover:-translate-y-0.5"
            >
              Explore Lookbook
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection