import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import './Home.css';

function Home() {
    const [playerInput, setPlayerInput] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (playerInput.trim()) {
            // Replace # with - here for UX, though handled in API too
            /* 
               The OverFast API expects name or name-tag.
               We will assume users might input "Name#Tag" or just "Name".
               Let's navigate to a profile route that will resolve this.
            */
            const formatted = playerInput.replace('#', '-');
            // If we don't know the exact ID yet, we might need a search step.
            // However, usually "Name-Tag" IS the ID. 
            // If it's just "Name", we'll need to search. 
            // For now, let's treat it as a direct lookup attempt on the profile page 
            // which will handle the "search vs id" logic or redirect.
            // But actually, the API has a /players?name=... endpoint which returns a list.
            // So checking "GamersCCCP#1569" -> "GamersCCCP-1569" is a direct ID.
            // Entering "Desperate" -> Need search.

            // Let's go to Profile with whatever they typed, and Profile page will handle "Searching..."
            navigate(`/profile/${formatted}`);
        }
    };

    return (
        <div className="home-page">
            <div className="hero-section">
                <h1 className="hero-title">
                    TRACK YOUR <span className="text-accent-blue">LEGACY</span>
                </h1>
                <p className="hero-subtitle">
                    Detailed statistics, hero mastery, and career tracking for Overwatch 2.
                </p>

                <form onSubmit={handleSearch} className="search-box-large">
                    <Search className="search-icon" size={24} />
                    <input
                        type="text"
                        placeholder="Enter BattleTag (e.g. Player#1234)"
                        value={playerInput}
                        onChange={(e) => setPlayerInput(e.target.value)}
                    />
                    <button type="submit" className="search-btn">
                        Track <ArrowRight size={20} />
                    </button>
                </form>

                <div className="featured-badges">
                    <span>PC</span>
                    <span>Console</span>
                    <span>Competitive</span>
                </div>
            </div>
        </div>
    );
}

export default Home;
