import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import "./Navbar.css";
export default function Navbar() {
    return (
        <>
            <nav className="navbar">

                <div className="nav-logo">
                    <h2>amazon<span>.in</span></h2>
                </div>

                <div className="nav-location">
             <LocationOnIcon className="location-icon" />
            <div>
        <small>Deliver to</small>
        <p>India</p>
    </div>
</div>

                <div className="nav-search">
                    <input
                        type="text"
                        placeholder="Search Amazon.in"
                    />
                    <button className="search-btn">
                         <SearchIcon />
                    </button>
                </div>

                <div className="nav-account">
                    <small>Hello, sign in</small>
                    <p>Account & Lists</p>
                </div>

                <div className="nav-orders">
                    <small>Returns</small>
                    <p>& Orders</p>
                </div>

                <div className="nav-cart">
                    <span>🛒</span>
                    <p>Cart</p>
                </div>

            </nav>
        </>
    );
}

