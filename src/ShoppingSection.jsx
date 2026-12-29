
import { Link } from "react-router-dom";
import "./ShoppingSection.css";

export default function ShoppingSection() {
    let categories = [
        {
            title: "Revamp your home",
            images: [
                "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=300",
                "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300",
                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=300",
                "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=300"
            ]
        },
        {
            title: "Electronics & accessories",
            images: [
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
                "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=300",
                "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300"
            ]
        },
        {
            title: "Style your day",
            images: [
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
                "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300",
                "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300",
                "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300"
            ]
        },
        {
            title: "Beauty & personal care",
            images: [
                "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300",
                "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300",
                "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=300",
                "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300"
            ]
        }
    ];

    return (
        <section className="shopping-section">
            {categories.map((category, index) => (
                <div className="shopping-card" key={index}>
                    <h2>{category.title}</h2>

                    <div className="shopping-images">
                        {category.images.map((image, i) => (
                            <img src={image} alt={category.title} key={i} />
                        ))}
                    </div>

                    {index === 1 ? (
                        <Link to="/product">View more</Link>
                    ) : (
                        <a href="#">View more</a>
                    )}
                </div>
            ))}
        </section>
    );
}
