import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Shop from './pages/Shop'
import Collections from './pages/Collections'
import Journal from './pages/Journal'
import ArticleDetail from './pages/ArticleDetail'
import UserProfile from './pages/UserProfile'
import Cart from './pages/Cart'
import AdminDashboard from './pages/AdminDashboard'
import AdminProducts from './pages/AdminProducts'
import AdminOrders from './pages/AdminOrders'
import AdminUsers from './pages/AdminUsers'
import CollectionDetail from './pages/CollectionDetail'
import Wishlist from './pages/Wishlist'
import AdminCollections from './pages/AdminCollections'
import About from './pages/About'
import Contact from './pages/Contact'
import Shipping from './pages/Shipping'
import Returns from './pages/Returns'
import SizeGuide from './pages/SizeGuide'
import Careers from './pages/Careers'
import Sustainability from './pages/Sustainability'
import Press from './pages/Press'
import AdminJobs from './pages/AdminJobs'
import JobDetail from './pages/JobDetail'
import AdminJobApplications from './pages/AdminJobApplications'
import AdminReviews from './pages/AdminReviews'
import AdminNewsletter from './pages/AdminNewsletter'
import AdminArticles from './pages/AdminArticles';
import AdminPress from './pages/AdminPress';



const ProtectedAdminRoute = ({ children }) => {
    const token = localStorage.getItem('userToken')
    const userInfo = (() => {
        try {
            const data = localStorage.getItem('userInfo')
            return data ? JSON.parse(data) : {}
        } catch {
            return {}
        }
    })()

    const isAdmin = token && userInfo.role === 'admin'

    if (!isAdmin) {
        window.location.href = '/login'
        return null
    }

    return children
}

function AppContent() {
    const location = useLocation()
    const isAdminRoute = location.pathname.startsWith('/admin')

    return (
        <>
            <Navbar />
            <div className={isAdminRoute ? '' : 'pt-16'}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />  {/* <-- ADD THIS */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/journal" element={<Journal />} />
                    <Route path="/journal/:slug" element={<ArticleDetail />} />
                    <Route path="/profile" element={<UserProfile />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/collections/:slug" element={<CollectionDetail />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/shipping" element={<Shipping />} />
                    <Route path="/returns" element={<Returns />} />
                    <Route path="/size-guide" element={<SizeGuide />} />
                    <Route path="/careers" element={<Careers />} />
                    <Route path="/sustainability" element={<Sustainability />} />
                    <Route path="/press" element={<Press />} />
                    <Route path="/careers/:id" element={<JobDetail />} />

                    <Route path="/admin/press" element={
                        <ProtectedAdminRoute>
                            <AdminPress />
                        </ProtectedAdminRoute>
                    } />

                    <Route path="/admin/articles" element={
                        <ProtectedAdminRoute>
                            <AdminArticles />
                        </ProtectedAdminRoute>
                    } />


                    <Route path="/admin/newsletter" element={
                        <ProtectedAdminRoute>
                            <AdminNewsletter />
                        </ProtectedAdminRoute>
                    } />

                    <Route path="/admin/reviews" element={
                        <ProtectedAdminRoute>
                            <AdminReviews />
                        </ProtectedAdminRoute>
                    } />

                    <Route path="/admin/job-applications" element={
                        <ProtectedAdminRoute>
                            <AdminJobApplications />
                        </ProtectedAdminRoute>
                    } />

                    <Route path="/admin/jobs" element={
                        <ProtectedAdminRoute>
                            <AdminJobs />
                        </ProtectedAdminRoute>
                    } />

                    <Route path="/admin" element={
                        <ProtectedAdminRoute>
                            <AdminDashboard />
                        </ProtectedAdminRoute>
                    } />
                    <Route path="/admin/collections" element={
                        <ProtectedAdminRoute>
                            <AdminCollections />
                        </ProtectedAdminRoute>
                    } />
                    <Route path="/admin/products" element={
                        <ProtectedAdminRoute>
                            <AdminProducts />
                        </ProtectedAdminRoute>
                    } />
                    <Route path="/admin/orders" element={
                        <ProtectedAdminRoute>
                            <AdminOrders />
                        </ProtectedAdminRoute>
                    } />
                    <Route path="/admin/users" element={
                        <ProtectedAdminRoute>
                            <AdminUsers />
                        </ProtectedAdminRoute>
                    } />
                </Routes>
            </div>
            {!isAdminRoute && <Footer />}
        </>
    )
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    )
}

export default App