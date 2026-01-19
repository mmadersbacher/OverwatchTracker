import RankShowcase from './RankShowcase';
import './PlayerHeader.css';

function PlayerHeader({ summary }) {
    // summary: { username, avatar, namecard, title, endorsement, competitive }

    return (
        <div className="player-header">
            <div className="header-bg" style={{ backgroundImage: `url(${summary.namecard})` }}>
                <div className="header-overlay"></div>
            </div>

            <div className="header-content container">
                <div className="avatar-section">
                    <img src={summary.avatar} alt="avatar" className="player-avatar" />
                    <div className="endorsement-badge">
                        <span className="endorsement-level">{summary.endorsement.level}</span>
                        <svg viewBox="0 0 100 100" className="endorsement-ring">
                            <circle cx="50" cy="50" r="45" stroke="var(--accent-color)" strokeWidth="5" fill="none" strokeDasharray="250" strokeDashoffset={250 - (summary.endorsement.level / 5) * 250} />
                        </svg>
                    </div>
                </div>

                <div className="identity-section">
                    <h1 className="player-name">{summary.username}</h1>
                    <p className="player-title">{summary.title}</p>

                    {/* New Rank Showcase Module */}
                    <RankShowcase competitive={summary.competitive} />
                </div>
            </div>
        </div>
    );
}

export default PlayerHeader;
