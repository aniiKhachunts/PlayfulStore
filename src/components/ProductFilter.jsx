import { useEffect, useState } from "react";

export default function ProductFilter({ onFilterChange, products }) {
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("");
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [sort, setSort] = useState("");

    useEffect(() => {
        const cats = [...new Set(products.map((p) => p.category))];
        setCategories(cats);
    }, [products]);

    const handleFilterChange = () => {
        onFilterChange({ category, priceRange, sort });
    };

    useEffect(() => {
        handleFilterChange();
    }, [category, priceRange, sort]);

    return (
        <div className="filter-bar">
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>

            <div className="price-filter">
                <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                />
                <span>Up to ${priceRange[1]}</span>
            </div>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Sort By</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
                <option value="az">Alphabetical: A-Z</option>
            </select>
        </div>
    );
}
