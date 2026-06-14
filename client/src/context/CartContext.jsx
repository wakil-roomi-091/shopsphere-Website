import { createContext, useState, useEffect } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart')
        return savedCart ? JSON.parse(savedCart) : []
    })

    const saveCartToBackend = async (items) => {
        const token = localStorage.getItem('userToken')
        if (!token) return
        try {
            const backendItems = items.map(item => ({
                productId: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: item.quantity
            }))

            await fetch('http://localhost:5000/api/cart', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ items: backendItems })
            })
        } catch (error) {
            console.error('Error saving cart:', error)
        }
    }

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems))
    }, [cartItems])

    useEffect(() => {
        const token = localStorage.getItem('userToken')
        if (token && cartItems.length > 0) {
            saveCartToBackend(cartItems)
        }
    }, [cartItems])

    const addToCart = (product, quantity = 1) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product._id)
            let newItems
            if (existingItem) {
                newItems = prevItems.map(item =>
                    item.id === product._id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            } else {
                newItems = [...prevItems, {
                    id: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.images?.[0],
                    quantity,
                    inStock: product.countInStock
                }]
            }
            const token = localStorage.getItem('userToken')
            if (token) saveCartToBackend(newItems)
            return newItems
        })
    }

    const removeFromCart = (id) => {
        setCartItems(prevItems => {
            const newItems = prevItems.filter(item => item.id !== id)
            const token = localStorage.getItem('userToken')
            if (token) saveCartToBackend(newItems)
            return newItems
        })
    }

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(id)
            return
        }
        setCartItems(prevItems => {
            const newItems = prevItems.map(item =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            )
            const token = localStorage.getItem('userToken')
            if (token) saveCartToBackend(newItems)
            return newItems
        })
    }

    // Clear cart from UI and localStorage only (keeps cart in database for next login)
    const clearCartForLogout = () => {
        setCartItems([])
        localStorage.removeItem('cart')
    }

    // Clear cart completely - also from database (for "Clear Cart" button on cart page)
    const clearCart = () => {
        setCartItems([])
        localStorage.removeItem('cart')
        const token = localStorage.getItem('userToken')
        if (token) {
            fetch('http://localhost:5000/api/cart', {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            }).catch(console.error)
        }
    }

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
    }

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0)
    }

    const loadCartFromBackend = async () => {
        const token = localStorage.getItem('userToken')
        if (!token) return
        try {
            const response = await fetch('http://localhost:5000/api/cart', {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            if (response.ok) {
                const backendCart = await response.json()
                if (backendCart && backendCart.length > 0) {
                    const formattedCart = backendCart.map(item => ({
                        id: item.productId?._id || item.productId,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        quantity: item.quantity,
                        inStock: 10
                    }))
                    setCartItems(formattedCart)
                    localStorage.setItem('cart', JSON.stringify(formattedCart))
                }
            }
        } catch (error) {
            console.error('Error loading cart:', error)
        }
    }

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            clearCartForLogout,
            getCartTotal,
            getCartCount,
            loadCartFromBackend,
            setCartItems
        }}>
            {children}
        </CartContext.Provider>
    )
}

export { CartContext }