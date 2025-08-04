import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { FaCheckCircle } from "react-icons/fa";

function Checkout() {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        card: "",
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const validateForm = () => {
        let newErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required";
        if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
            newErrors.email = "Valid email required";
        if (!form.address.trim()) newErrors.address = "Address is required";
        if (!form.card.match(/^\d{16}$/))
            newErrors.card = "Card must be 16 digits";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        setSuccess(true);
        dispatch(clearCart());
    };

    if (cart.length === 0 && !success)
        return <h2 style={{ textAlign: "center" }}>Your cart is empty.</h2>;

    return (
        <div className="checkout-page">
            <h2>Checkout</h2>

            {!success ? (
                <>
                    <div className="order-summary">
                        <h3>Order Total: ${totalPrice.toFixed(2)}</h3>
                    </div>

                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        {errors.name && <span className="error">{errors.name}</span>}

                        <input
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                        {errors.email && <span className="error">{errors.email}</span>}

                        <input
                            type="text"
                            placeholder="Address"
                            value={form.address}
                            onChange={(e) => setForm({ ...form, address: e.target.value })}
                        />
                        {errors.address && <span className="error">{errors.address}</span>}

                        <input
                            type="text"
                            placeholder="Card Number (16 digits)"
                            value={form.card}
                            onChange={(e) => setForm({ ...form, card: e.target.value })}
                            maxLength={16}
                        />
                        {errors.card && <span className="error">{errors.card}</span>}

                        <button type="submit" className="checkout-submit">
                            Place Order
                        </button>
                    </form>
                </>
            ) : (
                <motion.div
                    className="checkout-success"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                >
                    <h2><FaCheckCircle color="#4CAF50" /> Order Placed Successfully!</h2>
                    <p>Thank you for your purchase!</p>
                </motion.div>
            )}
        </div>
    );
}

export default Checkout;
