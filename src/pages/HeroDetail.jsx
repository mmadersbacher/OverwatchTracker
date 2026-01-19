import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getHeroDetails } from '../services/api';
import { ArrowLeft, Shield, Heart, Zap, MapPin, Activity } from 'lucide-react';
import './HeroDetail.css';

function HeroDetail() {
    const { heroId } = useParams();
    const [hero, setHero] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadHero() {
            try {
                const data = await getHeroDetails(heroId);
                setHero(data);
            } catch (err) {
                setError(`Failed to load data for ${heroId}`);
            } finally {
                setLoading(false);
            }
        }
        loadHero();
    }, [heroId]);

    if (loading) return <div className="loading-state">Loading Hero Data...</div>;
    if (error) return <div className="error-state">{error}</div>;
    if (!hero) return <div className="error-state">Hero not found</div>;

    return (
        <div className="hero-detail-page">
            <Link to="/heroes" className="back-link">
                <ArrowLeft size={20} /> Back to Heroes
            </Link>

            <div className="hero-header">
                <div className="hero-portrait-large">
                    <img src={hero.portrait} alt={hero.name} />
                </div>

                <div className="hero-summary">
                    <h1 className="detail-name">{hero.name}</h1>
                    <div className="detail-role">
                        <span className={`role-badge ${hero.role}`}>{hero.role}</span>
                    </div>
                    <p className="detail-description">{hero.description}</p>

                    <div className="detail-meta">
                        {hero.location && (
                            <div className="meta-item">
                                <MapPin size={18} className="meta-icon" />
                                <span>{hero.location}</span>
                            </div>
                        )}
                        {hero.birthday && (
                            <div className="meta-item">
                                <span>Birthday: {hero.birthday}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="hero-stats-grid">
                <div className="stats-card hitpoints">
                    <h3><Activity size={20} /> Hitpoints</h3>
                    <div className="hp-bars">
                        <div className="hp-stat"><Heart size={16} color="#ef4444" /> Health: {hero.hitpoints.health}</div>
                        <div className="hp-stat"><Shield size={16} color="#f99e1a" /> Armor: {hero.hitpoints.armor}</div>
                        <div className="hp-stat"><Zap size={16} color="#00dcf5" /> Shields: {hero.hitpoints.shields}</div>
                        <div className="hp-total">Total: {hero.hitpoints.total}</div>
                    </div>
                </div>

                <div className="stats-card story">
                    <h3>Origin Story</h3>
                    <p>{hero.story.summary}</p>
                </div>
            </div>

            <div className="abilities-section">
                <h2>Abilities</h2>
                <div className="abilities-list">
                    {hero.abilities.map((abi, index) => (
                        <div key={index} className="ability-card">
                            <div className="ability-icon">
                                {abi.icon && <img src={abi.icon} alt={abi.name} />}
                            </div>
                            <div className="ability-content">
                                <h4>{abi.name}</h4>
                                <p>{abi.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default HeroDetail;
