
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductDetails.css";

export default function ProductDetails() {
    const navigate = useNavigate();

    const [quantity, setQuantity] = useState(1);
    const [cartCount, setCartCount] = useState(0);
    const [message, setMessage] = useState("");
            
    const product = {
        title: "ASUS Vivobook 15, Intel Core i5 Laptop",
        brand: "ASUS",
        rating: 4.3,
        reviews: 2456,
        price: 52990,
        oldPrice: 69990,
        discount: 24,
        image:
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000",
        description:
            "Experience powerful performance with the ASUS Vivobook 15. Designed for everyday productivity, entertainment and multitasking.",
        features: [
            "Intel Core i5 Processor",
            "16GB RAM",
            "512GB SSD Storage",
            "15.6-inch Full HD Display",
            "Windows 11 Home",
            "Lightweight and stylish design"
        ]
    };

    const reviews = [
        {
            name: "Rahul Sharma",
            rating: 5,
            title: "Excellent laptop!",
            comment:
                "Great performance, fast booting and beautiful display. Perfect for daily work."
        },
        {
            name: "Priya Singh",
            rating: 4,
            title: "Good product",
            comment:
                "The laptop works smoothly. Battery backup is good and the design looks premium."
        },
        {
            name: "Aman Khan",
            rating: 5,
            title: "Value for money",
            comment:
                "Very good laptop for students and office work. Happy with the purchase."
        }
    ];

    const addToCart = () => {
        setCartCount(prev => prev + quantity);
        setMessage(`${quantity} item(s) added to your cart!`);
    };

    const buyNow = () => {
        setMessage("Proceeding to checkout...");
        // Later we can connect this to a checkout page.
    };

    return (
        <div className="product-page">

            {/* Product Section */}

            <div className="product-container">

                {/* Product Image */}

                <div className="product-image-section">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="main-product-image"
                    />
                </div>

                {/* Product Information */}

                <div className="product-info">

                    <p className="product-brand">
                        Visit the {product.brand} Store
                    </p>

                    <h1>{product.title}</h1>

                    <div className="product-rating">
                        <span className="stars">★★★★☆</span>
                        <span>{product.rating} out of 5</span>
                        <span className="review-link">
                            {product.reviews.toLocaleString("en-IN")} ratings
                        </span>
                    </div>

                    <hr />

                    <p className="deal-label">Limited time deal</p>

                    <div className="price-section">
                        <span className="discount">
                            -{product.discount}%
                        </span>

                        <span className="current-price">
                            ₹{product.price.toLocaleString("en-IN")}
                        </span>
                    </div>

                    <p className="old-price">
                        M.R.P.: <del>
                            ₹{product.oldPrice.toLocaleString("en-IN")}
                        </del>
                    </p>

                    <p className="saving">
                        You save ₹{(product.oldPrice - product.price)
                            .toLocaleString("en-IN")}
                    </p>

                    <p className="tax-info">
                        Inclusive of all taxes
                    </p>

                    <hr />

                    <h3>About this item</h3>

                    <p className="product-description">
                        {product.description}
                    </p>

                    <ul className="feature-list">
                        {product.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>

                </div>

                {/* Purchase Section */}

                <div className="purchase-box">

                    <p className="purchase-price">
                        ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    <p className="delivery-info">
                        FREE delivery available
                    </p>

                    <p className="stock-status">
                        In stock
                    </p>

                    <label htmlFor="quantity">Quantity:</label>

                    <select
                        id="quantity"
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(Number(e.target.value))
                        }
                    >
                        {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>
                                {num}
                            </option>
                        ))}
                    </select>

                    <button
                        className="add-cart-btn"
                        onClick={addToCart}
                    >
                        Add to Cart
                    </button>

                    <button
                        className="buy-now-btn"
                        onClick={buyNow}
                    >
                        Buy Now
                    </button>

                    {message && (
                        <p className="cart-message">{message}</p>
                    )}

                    <p className="secure-info">
                        Secure transaction
                    </p>

                    <p className="sold-by">
                        Sold by: Amazon
                    </p>

                    <button
                        className="view-cart-btn"
                        onClick={() => navigate("/cart")}
                    >
                        View Cart ({cartCount})
                    </button>

                </div>

            </div>

            {/* Customer Reviews */}

            <section className="reviews-section">

                <h2>Customer Reviews</h2>

                <div className="overall-rating">
                    <span className="stars">★★★★☆</span>
                    <h3>{product.rating} out of 5</h3>
                    <p>{product.reviews.toLocaleString("en-IN")} global ratings</p>
                </div>

                <hr />

                {reviews.map((review, index) => (
                    <div className="review-card" key={index}>

                        <h4>{review.name}</h4>

                        <span className="stars">
                            {"★".repeat(review.rating)}
                            {"☆".repeat(5 - review.rating)}
                        </span>

                        <h3>{review.title}</h3>

                        <p>{review.comment}</p>

                    </div>
                ))}

            </section>

        </div>
    );
}
