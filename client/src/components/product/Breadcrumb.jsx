import { Link } from 'react-router-dom'

function Breadcrumb({ productName }) {
    return (
        <div className="text-sm text-text-light mb-6">
            <Link to="/" className="hover:text-gold">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/shop" className="hover:text-gold">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-gold">{productName}</span>
        </div>
    )
}

export default Breadcrumb