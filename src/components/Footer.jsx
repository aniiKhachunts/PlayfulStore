import { FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo">
                    <h3>PlayfulStore</h3>
                    <p>Modern Minimal E-commerce React App</p>
                </div>

                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/cart">Cart</Link>
                    <Link to="/wishlist">Wishlist</Link>
                    <Link to="/checkout">Checkout</Link>
                </div>

                <div className="footer-socials">
                    <a href="#" aria-label="Twitter"><FaTwitter /></a>
                    <a href="#" aria-label="Instagram"><FaInstagram /></a>
                    <a href="#" aria-label="GitHub"><FaGithub /></a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} PlayfulStore. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
