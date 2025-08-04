import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHeart, FaRegHeart, FaCheckCircle  } from "react-icons/fa";

function ProductCard({ product }) {
    const dispatch = useDispatch();
    const wishlist = useSelector((state) => state.wishlist);
    const [toastMessage, setToastMessage] = useState("");

    const isInWishlist = wishlist.some((item) => item.id === product.id);

    const handleAddToCart = (e) => {
        e.stopPropagation();
        dispatch(addToCart(product));
        setToastMessage(
            <>
                <FaCheckCircle style={{ color: "#4CAF50", marginRight: "6px" }} />
                Added to cart
            </>
        );
        setTimeout(() => setToastMessage(""), 1500);
    };

    const handleWishlist = (e) => {
        e.stopPropagation();
        dispatch(toggleWishlist(product));
        setTimeout(() => setToastMessage(""), 1500);
    };

    return (
        <motion.div
            className="product-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
        >
            <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div className="product-image-wrapper">
                    <img src={product.image} alt={product.title} className="product-image" />
                </div>
                <h3 className="product-title">{product.title}</h3>
            </Link>

            <p className="product-price">${product.price.toFixed(2)}</p>

            <div className="product-actions">
                <motion.button
                    className="add-to-cart-btn"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToCart}
                >
                    🛒 Add to Cart
                </motion.button>
                <motion.button
                    className={`wishlist-btn ${isInWishlist ? "active" : ""}`}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleWishlist}
                >
                    {isInWishlist ? <FaHeart /> : <FaRegHeart />} Wishlist
                </motion.button>
            </div>

            {toastMessage && (
                <motion.div
                    className="toast"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                >
                    {toastMessage}
                </motion.div>
            )}
        </motion.div>
    );
}

export default ProductCard;
