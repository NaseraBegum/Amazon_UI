
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="amazon-footer">

            <div className="back-to-top"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                Back to top
            </div>

            <div className="footer-main">

                <div className="footer-column">
                    <h3>Get to Know Us</h3>
                    <a href="#">About Amazon</a>
                    <a href="#">Careers</a>
                    <a href="#">Press Releases</a>
                    <a href="#">Amazon Science</a>
                </div>

                <div className="footer-column">
                    <h3>Connect with Us</h3>
                    <a href="#">Facebook</a>
                    <a href="#">Twitter</a>
                    <a href="#">Instagram</a>
                </div>

                <div className="footer-column">
                    <h3>Make Money with Us</h3>
                    <a href="#">Sell on Amazon</a>
                    <a href="#">Sell under Amazon Accelerator</a>
                    <a href="#">Protect and Build Your Brand</a>
                    <a href="#">Become an Affiliate</a>
                    <a href="#">Fulfilment by Amazon</a>
                </div>

                <div className="footer-column">
                    <h3>Let Us Help You</h3>
                    <a href="#">Your Account</a>
                    <a href="#">Returns Centre</a>
                    <a href="#">100% Purchase Protection</a>
                    <a href="#">Amazon App Download</a>
                    <a href="#">Help</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>Amazon</p>
                <p>Conditions of Use & Sale | Privacy Notice | Interest-Based Ads</p>
                <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
            </div>

        </footer>
    );
}
