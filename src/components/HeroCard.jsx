import { Link } from 'react-router-dom';
import './HeroCard.css';

function HeroCard({ hero }) {
    // hero: { key, name, portrait, role }

    const roleColors = {
        tank: '#fa9c1e',    // Overwatch orange/brown
        damage: '#d63384',  // Pink/magenta for damage in some OW UIs, or just generic red
        support: '#00dcf5'  // Blue/Cyan
    };

    return (
        <Link to={`/heroes/${hero.key}`} className="hero-card">
            <div className="card-image-wrapper">
                <img src={hero.portrait} alt={hero.name} className="hero-portrait" loading="lazy" />
                <div className="hero-overlay"></div>
            </div>
            <div className="hero-info">
                <h3 className="hero-name">{hero.name}</h3>
                <span className="hero-role" style={{ color: roleColors[hero.role] || '#fff' }}>
                    {hero.role.toUpperCase()}
                </span>
            </div>
        </Link>
    );
}

export default HeroCard;
