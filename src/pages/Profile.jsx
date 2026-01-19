import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPlayerSummary, getPlayerStats, getPlayerCareerStats } from '../services/api';
import PlayerHeader from '../components/PlayerHeader';
import PlayerStats from '../components/PlayerStats';
import { Filter, Users, Globe, Monitor, Gamepad2, AlertTriangle } from 'lucide-react';
import classNames from 'classnames';
import './Profile.css';

function Profile() {
    const { playerId } = useParams();
    const navigate = useNavigate();
    const [summary, setSummary] = useState(null);
    const [stats, setStats] = useState(null);
    const [career, setCareer] = useState(null); // Deep stats
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filters
    const [gamemode, setGamemode] = useState('competitive');
    const [platform, setPlatform] = useState('pc');

    useEffect(() => {
        async function loadProfile() {
            setLoading(true);
            setError(null);

            try {
                const safeId = playerId.replace('#', '-');
                if (safeId !== playerId) {
                    navigate(`/profile/${safeId}`, { replace: true });
                    return;
                }

                // 1. Fetch Summary first to ensure player exists
                const summaryData = await getPlayerSummary(safeId);

                if (!summaryData) {
                    setError('Player not found or profile is private.');
                } else {
                    setSummary(summaryData);

                    // 2. Fetch specific stats based on filters
                    // If profile is private, these might fail or return null, handled in API wrapper
                    const [statsData, careerData] = await Promise.all([
                        getPlayerStats(safeId, gamemode, platform),
                        getPlayerCareerStats(safeId, gamemode, platform)
                    ]);

                    setStats(statsData);
                    setCareer(careerData);
                }

            } catch (err) {
                console.error(err);
                if (err.message === 'RATE_LIMIT') {
                    setError('API RATE LIMITED. PLEASE WAIT A MOMENT.');
                } else if (err.message === 'API_ERROR') {
                    setError('OVERFAST API IS DOWN. TRY AGAIN LATER.');
                } else {
                    setError('FAILED TO LOAD PROFILE. PRIVATE OR NOT FOUND.');
                }
            } finally {
                setLoading(false);
            }
        }
        loadProfile();
    }, [playerId, navigate, gamemode, platform]);

    if (loading && !summary) {
        return (
            <div className="loading-container">
                <div className="loader-glitch" data-text="ANALYZING...">ANALYZING...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="profile-error">
                <div className="error-icon"><AlertTriangle size={64} /></div>
                <h1>ACCESS DENIED</h1>
                <p>{error}</p>
                <button onClick={() => navigate('/')} className="back-btn skew-box"><span>RETURN</span></button>
            </div>
        );
    }

    return (
        <div className="profile-page">
            {summary && <PlayerHeader summary={summary} />}

            <div className="container profile-content">
                <div className="stats-controls skew-box">
                    <div className="control-group">
                        <button
                            className={classNames('ctrl-btn', { active: gamemode === 'competitive' })}
                            onClick={() => setGamemode('competitive')}
                        >
                            <Users size={16} /> COMPETITIVE <span className="btn-sub">(CURRENT)</span>
                        </button>
                        <button
                            className={classNames('ctrl-btn', { active: gamemode === 'quickplay' })}
                            onClick={() => setGamemode('quickplay')}
                        >
                            <Globe size={16} /> QUICK PLAY <span className="btn-sub">(ALL TIME)</span>
                        </button>
                    </div>

                    <div className="control-group">
                        <button
                            className={classNames('ctrl-btn', { active: platform === 'pc' })}
                            onClick={() => setPlatform('pc')}
                        >
                            <Monitor size={16} /> PC
                        </button>
                        <button
                            className={classNames('ctrl-btn', { active: platform === 'console' })}
                            onClick={() => setPlatform('console')}
                        >
                            <Gamepad2 size={16} /> CONSOLE
                        </button>
                    </div>
                </div>

                {loading && (
                    <div className="stats-loading-overlay">
                        <span>Updating Neural Link...</span>
                    </div>
                )}

                {!loading && !stats ? (
                    <div className="private-notice skew-box">
                        <h2>NO {gamemode.toUpperCase()} DATA FOUND</h2>
                        <p>User has not played this mode on {platform}, or profile is private.</p>
                    </div>
                ) : (
                    <>
                        {stats && <PlayerStats stats={stats} career={career} />}
                    </>
                )}
            </div>
        </div>
    );
}

export default Profile;
