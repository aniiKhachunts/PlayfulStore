import { useDispatch, useSelector } from "react-redux";
import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import {
    FaSadTear,
    FaTrash,
    FaPlus,
    FaMinus,
    FaArrowRight
} from "react-icons/fa";

function Cart() {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cart.length === 0)
        return (
            <div className="cart-empty">
                <h2>
                    Your cart is empty <FaSadTear style={{ color: "#FCA510", marginLeft: "5px" }} />
                </h2>
                <Link to="/">Go Shopping</Link>
            </div>
        );

    return (
        <div className="cart-page">
            <h2>Your Cart</h2>
            <table className="cart-table">
                <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Subtotal</th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                {cart.map((item) => (
                    <tr key={item.id}>
                        <td className="cart-item" data-label="Product">
                            <div className="cart-item-content">
                                <img src={item.image} alt={item.title} />
                                <span className="cart-item-title">{item.title}</span>
                            </div>
                        </td>
                        <td data-label="Price">${item.price.toFixed(2)}</td>
                        <td data-label="Qty" className="cart-qty">
                            <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                                <FaMinus />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => dispatch(increaseQuantity(item.id))}>
                                <FaPlus />
                            </button>
                        </td>
                        <td data-label="Subtotal">${(item.price * item.quantity).toFixed(2)}</td>
                        <td>
                            <button
                                className="remove-btn"
                                onClick={() => dispatch(removeFromCart(item.id))}
                            >
                                <FaTrash />
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div className="cart-summary">
                <h3>Total: ${totalPrice.toFixed(2)}</h3>
                <button className="clear-cart" onClick={() => dispatch(clearCart())}>
                    <FaTrash style={{ marginRight: "6px" }} /> Clear Cart
                </button>
                <Link to="/checkout" className="checkout-btn">
                    Checkout <FaArrowRight style={{ marginLeft: "6px" }} />
                </Link>
            </div>
        </div>
    );
}

export default Cart;
