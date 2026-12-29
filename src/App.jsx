import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import CategoryNav from "./CategoryNav";
import Footer from "./Footer";
import HeroSection from "./HeroSection";
import ShoppingSection from "./ShoppingSection";
import ProductDetail from "./ProductDetail";

function Home() {
    return (
        <>
            <Navbar />
            <CategoryNav />
            <HeroSection />
            <ShoppingSection />
            <Footer />
        </>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            <Route
                path="/product"
                element={
                    <>
                        <Navbar />
                        <CategoryNav />
                        <ProductDetail />
                        <Footer />
                    </>
                }
            />
        </Routes>
    );
}

export default App;