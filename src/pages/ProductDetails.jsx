import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import { motion } from "framer-motion";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);
    const wishlist = useSelector((state) => state.wishlist);

    useEffect(() => {
        const fetchProduct = async () => {
            const res = await fetch(`https://fakestoreapi.com/products/${id}`);
            const data = await res.json();
            setProduct(data);

            const resRelated = await fetch(
                `https://fakestoreapi.com/products/category/${encodeURIComponent(data.category)}`
            );
            const related = await resRelated.json();
            setRelatedProducts(related.filter((p) => p.id !== data.id));
        };
        fetchProduct();
    }, [id]);

    if (!product) return <h2 style={{ textAlign: "center" }}>Loading product...</h2>;

    const isInCart = cart.some((item) => item.id === product.id);
    const isInWishlist = wishlist.some((item) => item.id === product.id);

    return (
        <motion.div
            className="product-details-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <div className="product-details">
                <div className="product-details-image-wrapper">
                    <img src={product.image} alt={product.title}/>
                </div>

                <div className="product-info">
                    <h2>{product.title}</h2>
                    <p className="product-category">Category: {product.category}</p>
                    <p className="product-rating">
                        <FaStar style={{ color: "#f5a623", marginRight: "4px" }}/>
                        {product.rating.rate} ({product.rating.count} reviews)
                    </p>

                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <p className="product-description">{product.description}</p>

                    <div className="product-detail-actions">
                        <button
                            className="add-to-cart-btn"
                            onClick={() => dispatch(addToCart(product))}
                            disabled={isInCart}
                        >
                            {isInCart ? "In Cart" : "Add to Cart"}
                        </button>
                        <button
                            className={`wishlist-btn ${isInWishlist ? "active" : ""}`}
                            onClick={() => dispatch(toggleWishlist(product))}
                        >
                            {isInWishlist ? <FaHeart/> : <FaRegHeart/>} Wishlist
                        </button>
                    </div>
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <div className="related-products">
                    <h3>Related Products</h3>
                    <div className="related-grid">
                        {relatedProducts.slice(0, 4).map((item) => (
                            <Link to={`/product/${item.id}`} key={item.id} className="related-item">
                                <img src={item.image} alt={item.title}/>
                                <p>${item.price.toFixed(2)}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
}

export default ProductDetails;
