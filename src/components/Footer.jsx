import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer>
            <div class="footer-inner">
                <p>2026 One Step Ahead. All Rights Reserved.</p>
                <p><Link to="/terms">Terms of Service</Link> | <Link to="/privacy-policy">Privacy Policy</Link></p>
                <p>Website built & designed by <a href="https://sweetleaf.studio/" target="_blank" rel="noopener noreferrer">sweet leaf studio</a>.</p>
            </div>
        </footer>
    )
}

export default Footer;
