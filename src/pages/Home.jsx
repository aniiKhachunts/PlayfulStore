import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ProductFilter from "../components/ProductFilter";
import { motion, AnimatePresence } from "framer-motion";

function Home() {
    const dispatch = useDispatch();
    const { items: products, status, error } = useSelector(
        (state) => state.products
    );

    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        if (status === "idle") {
            dispatch(getProducts());
        }
    }, [status, dispatch]);

    useEffect(() => {
        setFilteredProducts(products);
    }, [products]);

    const handleFilterChange = ({ category, priceRange, sort }) => {
        let temp = [...products];

        if (category) {
            temp = temp.filter((p) => p.category === category);
        }

        temp = temp.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

        if (sort === "price-low") temp.sort((a, b) => a.price - b.price);
        if (sort === "price-high") temp.sort((a, b) => b.price - a.price);
        if (sort === "rating") temp.sort((a, b) => b.rating.rate - a.rating.rate);
        if (sort === "az") temp.sort((a, b) => a.title.localeCompare(b.title));

        setFilteredProducts(temp);
    };

    if (status === "loading") return <Loader />;
    if (status === "failed") return <p>Error: {error}</p>;

    return (
        <div>
            <ProductFilter onFilterChange={handleFilterChange} products={products} />
            <div className="products-grid">
                <AnimatePresence>
                    {filteredProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 30 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default Home;
