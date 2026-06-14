import { Link } from 'react-router-dom'

function ProductNotFound() {
    return (
        <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
            <div className="text-center">
                <h2 className="text-2xl font-playfair text-charcoal mb-4">Product Not Found</h2>
                <Link to="/" className="text-gold hover:underline">Back to Home</Link>
            </div>
        </div>
    )
}

export default ProductNotFound