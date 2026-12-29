import deals from "./assets/images/deals.avif";
import phone from "./assets/images/phone.avif";
import christmas from "./assets/images/christmas.avif";
import funzone from "./assets/images/funzone.avif";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "./HeroSection.css";

export default function HeroSection() {

    let banners = [
        {
            title: "Deals starting ₹99",
            subtitle: "Weekend maha loot live now",
            image: deals
        },
        {
            title: "Starting ₹9,499*",
            subtitle: "Battery ka king",
            image: phone
        },
        {
            title: "Up to 70% off",
            subtitle: "Holiday gifting made easy",
            image: christmas
        },
        {
            title: "Win up to ₹300 back",
            subtitle: "FUN ZONE",
            image: funzone
        }
    ];

    return (
        <section className="hero-section">

            {banners.map((banner, index) => (
                <div className="promo-card" key={index}>

                    <h2>{banner.title}</h2>
                    <p>{banner.subtitle}</p>

                    <img
                        src={banner.image}
                        alt={banner.title}
                    />

                </div>
            ))}

            

        </section>
    );
}
