import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Navbar() {
    const cartCount = useSelector((state) =>
        state.cart.reduce((sum, item) => sum + item.quantity, 0)
    );
    const wishlistCount = useSelector((state) => state.wishlist.length);

    const [cartAnimate, setCartAnimate] = useState(false);
    const [wishlistAnimate, setWishlistAnimate] = useState(false);

    useEffect(() => {
        if (cartCount > 0) {
            setCartAnimate(true);
            const t = setTimeout(() => setCartAnimate(false), 400);
            return () => clearTimeout(t);
        }
    }, [cartCount]);

    useEffect(() => {
        if (wishlistCount > 0) {
            setWishlistAnimate(true);
            const t = setTimeout(() => setWishlistAnimate(false), 400);
            return () => clearTimeout(t);
        }
    }, [wishlistCount]);

    return (
        <motion.nav
            className="navbar"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <Link to="/" className="logo">
                PlayfulStore
            </Link>

            <div className="nav-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/wishlist">
                    Wishlist{" "}
                    <motion.span
                        className={`badge ${wishlistAnimate ? "badge-bounce" : ""}`}
                    >
                        {wishlistCount}
                    </motion.span>
                </NavLink>
                <NavLink to="/cart">
                    Cart{" "}
                    <motion.span
                        className={`badge ${cartAnimate ? "badge-bounce" : ""}`}
                    >
                        {cartCount}
                    </motion.span>
                </NavLink>
            </div>
        </motion.nav>
    );
}

export default Navbar;
