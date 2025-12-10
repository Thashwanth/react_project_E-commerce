import { useState } from 'react';
import './Cart_products.css';
import { useNavigate, useLocation } from 'react-router-dom';

export function Cart_page() {
    const navigate = useNavigate();
    const { state } = useLocation();

    const [cartItems, setCartItems] = useState(state?.cart_products || []);

    function removeItem(id) {
        const updated = cartItems.filter(item => item.id !== id);
        setCartItems(updated);
    }

    
    function clearCart() {
        setCartItems([]);
    }

    function close() {
        navigate("/", { state: { cart_products: cartItems } });
    }

    function purchase(){
        alert("you have purchase is complete")
        setCartItems([]);

    }

    const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Your Cart</h1>
            <br />

            {cartItems.length === 0 ? (<>   <h2>Your cart is empty 🛒</h2>
                <button className="clear-btn" onClick={close}>
                    Close & Save
                </button> </>


            ) : (
                <>
                    <div className="cart-list">
                        {cartItems.map(product => (
                            <div key={product.id} className="cart-card">
                                <img src={product.thumbnail} alt={product.title} />
                                <div className="cart-info">
                                    <h3>{product.title}</h3>
                                    <p>Price: ₹{Math.floor(product.price)}</p>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeItem(product.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <hr />
                    <h2>Total: ₹{Math.floor(totalPrice)}</h2>
                    <button className="clear-btn" onClick={purchase}>Purchase</button>

                    <button className="clear-btn" onClick={clearCart}>
                        Clear Cart
                    </button>

                    <button className="clear-btn" onClick={close}>
                        Close & Save
                    </button>
                </>
            )}
        </div>
    );
}
