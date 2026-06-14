import Navbar from '../components/common/Navbar'
import HeroSection from '../components/home/HeroSection'
import FeaturesSection from '../components/home/FeaturesSection'
import CategoriesSection from '../components/home/CategoriesSection'
import ProductsGrid from '../components/home/ProductsGrid'
import TrustSection from '../components/home/TrustSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import InstagramSection from '../components/home/InstagramSection'
import CTASection from '../components/home/CTASection'

function Home() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <HeroSection />
            <FeaturesSection />
            <CategoriesSection />
            <ProductsGrid />
            <TrustSection />
            <TestimonialsSection />
            <InstagramSection />
            <CTASection />
        </div>
    )
}

export default Home