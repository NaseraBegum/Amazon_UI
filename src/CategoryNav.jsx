
import MenuIcon from "@mui/icons-material/Menu";
import "./CategoryNav.css";

export default function CategoryNav() {
    return (
        <div className="category-nav">

            <div className="category-all">
                <MenuIcon />
                <span>All</span>
            </div>

            <p>Today's Deals</p>
            <p>Customer Service</p>
            <p>Buy Again</p>
            <p>Gift Cards</p>
            <p>Amazon miniTV</p>
            <p>Sell</p>
            <p>Browsing History</p>
            <p>Fashion</p>
            <p>Electronics</p>
            <p>Home & Kitchen</p>

        </div>
    );
}
