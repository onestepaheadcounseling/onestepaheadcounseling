import { useState, useEffect } from "react";
import { scrollSmoothTo as scrollTo } from "../utils/scrollTo";
import { Link, useNavigate, useLocation } from "react-router-dom";

const NavBar = () => {
    const [active, setActive] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            const heroEl = document.getElementById("hero");
            const heroHeight = heroEl ? heroEl.offsetHeight : 0;
            setScrolled(heroEl ? window.scrollY > heroHeight - 100 : true);
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location]);

    function handleNavClick(elementId) {
        setActive(elementId);
        setMenuOpen(false);

        if (location.pathname === "/") {
            scrollTo(elementId);
        } else {
            navigate("/", { state: { scrollTo: elementId } });
        }
    }

    return (
        <div className={`nav-bar ${scrolled ? "nav-bar--scrolled" : ""}`}>
            <div className="nav-bar-inner">
                <div className={active === "hero" ? "logo active" : "logo"} onClick={() => handleNavClick("hero")}>One Step Ahead</div>
                <button
                    className={`hamburger ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <div className={`nav-links ${menuOpen ? "open" : ""}`}>
                    <div className={active === "our-story" ? "active" : ""} onClick={() => handleNavClick("our-story")}>Our Story</div>

                    <div className="nav-item-dropdown">
                        <div className={active === "our-services" ? "active" : ""} onClick={() => handleNavClick("our-services")}>Our Services</div>
                        <div className="dropdown-menu">
                            <Link to="/services/therapy-counseling" onClick={() => setMenuOpen(false)}>Therapy & Mental Health</Link>
                            <Link to="/services/academic-counseling" onClick={() => setMenuOpen(false)}>Academic Counseling</Link>
                        </div>
                    </div>

                    <Link to="/faq" onClick={() => setMenuOpen(false)}>FAQ</Link>
                    <Link className="contact-button" to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
                </div>
            </div>
        </div>
    );
};

export default NavBar;