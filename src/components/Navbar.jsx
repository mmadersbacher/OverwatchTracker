import { Link, useLocation } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';
import logo from '../assets/logo.png';
import './Navbar.css';

function Navbar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="navbar-deco-top"></div>
            <div className="container navbar-content">
                <Link to="/" className="logo-wrapper">
                    <img src={logo} alt="OW Tracker" className="nav-logo" />
                </Link>

                <div className="nav-links">
                    <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
                    <Link to="/heroes" className={`nav-link ${isActive('/heroes')}`}>Heroes</Link>
                    <Link to="/maps" className={`nav-link ${isActive('/maps')}`}>Maps</Link>
                </div>

                <div className="nav-actions">
                    {/* Placeholder for small search or user actions */}
                    <a href="https://github.com/TeKrop/overfast-api" target="_blank" rel="noreferrer" className="api-link">API Stats</a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
