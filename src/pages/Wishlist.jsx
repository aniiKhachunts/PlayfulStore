import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { FaHeartBroken } from "react-icons/fa";

function Wishlist() {
    const dispatch = useDispatch();
    const wishlist = useSelector((state) => state.wishlist);

    if (wishlist.length === 0)
        return (
            <div className="wishlist-empty">
                <h2>
                    Your wishlist is empty <FaHeartBroken style={{ color: "#e74c3c", marginLeft: "5px" }}/>
                </h2>

                <Link to="/">Browse Products</Link>
            </div>
        );

    return (
        <div className="wishlist-page">
            <h2>Your Wishlist</h2>
            <div className="wishlist-grid">
                {wishlist.map((item) => (
                    <div key={item.id} className="wishlist-item">
                        <img src={item.image} alt={item.title}/>
                        <h3>{item.title}</h3>
                        <p>${item.price.toFixed(2)}</p>
                        <div className="wishlist-actions">
                            <button onClick={() => dispatch(addToCart(item))}>Add to Cart</button>
                            <button onClick={() => dispatch(toggleWishlist(item))}>Remove</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Wishlist;
