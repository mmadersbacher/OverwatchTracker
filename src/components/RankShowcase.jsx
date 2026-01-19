import { useState } from 'react';
import { ChevronDown, Trophy, Minus } from 'lucide-react';
import './RankShowcase.css';

function RankShowcase({ competitive }) {
    // competitive: { pc: { tank: {...}, damage: {...} }, console: {...} } or null
    const [season, setSeason] = useState('Current Season');

    // Default to PC, fallback to Console if PC is empty
    const hasPC = competitive?.pc && Object.keys(competitive.pc).length > 0;
    const platformData = hasPC ? competitive.pc : (competitive?.console || {});

    const roles = ['tank', 'damage', 'support'];

    // Helper to safely get rank data
    const getRank = (role) => {
        return platformData[role] || null;
    };

    return (
        <div className="rank-showcase skew-box">
            <div className="rank-header">
                <div className="season-select-wrapper" title="Historical data is not available via this API.">
                    <span className="season-label">SEASON</span>
                    <div className="season-dropdown disabled">
                        <span>{season}</span>
                        <ChevronDown size={14} />
                    </div>
                </div>
                <div className="platform-idx">
                    {hasPC ? 'PC POOL' : 'CONSOLE POOL'}
                </div>
            </div>

            <div className="ranks-grid">
                {roles.map(role => {
                    const rankCallback = getRank(role);

                    return (
                        <div key={role} className="rank-slot">
                            <div className={`role-label ${role}`}>{role.toUpperCase()}</div>

                            {rankCallback ? (
                                <div className="rank-content">
                                    <div className="rank-icon-wrapper">
                                        <img src={rankCallback.rank_icon || rankCallback.icon} alt={rankCallback.division} className="main-rank-icon" />
                                        {/* Peak Rank / Animation Placeholder */}
                                        <div className="rank-shine"></div>
                                    </div>

                                    <div className="rank-details">
                                        <div className="rank-division">{rankCallback.division} {rankCallback.tier}</div>
                                        {/* Simulated Peak: In a real app we'd compare history. For now we just show it matches current. */}
                                        <div className="rank-peak">
                                            <Trophy size={10} color="#f99e1a" />
                                            <span>PEAK: SAME</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="rank-empty">
                                    <Minus size={24} className="empty-dash" />
                                    <span className="unranked-text">UNRANKED</span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default RankShowcase;
