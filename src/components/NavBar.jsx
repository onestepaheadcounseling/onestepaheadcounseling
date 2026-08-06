import { useState, useEffect } from "react";
import { scrollSmoothTo as scrollTo } from "../utils/scrollTo";
import { Link, useNavigate, useLocation } from "react-router-dom";

const NavBar = () => {
    const [active, setActive] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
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
        setServicesOpen(false);

        if (location.pathname === "/") {
            scrollTo(elementId);
        } else {
            navigate("/", { state: { scrollTo: elementId } });
        }
    }

    function toggleMenu() {
        setMenuOpen(!menuOpen);
        setServicesOpen(false); // reset dropdown whenever the hamburger is toggled
    }

    function handleServicesClick(e) {
        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        if (isMobile) {
            // On mobile the label's only job is to reveal the submenu links,
            // never navigate — otherwise tapping it (or closing it) yanks
            // you back to the homepage section instead.
            e.stopPropagation();
            setServicesOpen(!servicesOpen);
        } else {
            handleNavClick("our-services");
        }
    }

    return (
        <div className={`nav-bar ${scrolled ? "nav-bar--scrolled" : ""}`}>
            <div className="nav-bar-inner">
                <div className={active === "hero" ? "logo active" : "logo"} onClick={() => handleNavClick("hero")}>One Step Ahead</div>
                <button
                    className={`hamburger ${menuOpen ? "open" : ""}`}
                    onClick={toggleMenu}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <div className={`nav-links ${menuOpen ? "open" : ""}`}>
                    <div className={active === "our-story" ? "active" : ""} onClick={() => handleNavClick("our-story")}>Our Story</div>

                    <div className={`nav-item-dropdown ${servicesOpen ? "open" : ""}`}>
                        <div
                            className={active === "our-services" ? "active" : ""}
                            onClick={handleServicesClick}
                            aria-expanded={servicesOpen}
                        >
                            Our Services
                            <span className="dropdown-caret" aria-hidden="true">^</span>
                        </div>
                        <div className="dropdown-menu">
                            <Link to="/services/therapy-counseling" onClick={() => handleNavClick("our-services")}>Therapy & Mental Health</Link>
                            <Link to="/services/academic-counseling" onClick={() => handleNavClick("our-services")}>Academic Counseling</Link>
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
