import { useState, useMemo } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
    PieChart, Pie, Legend,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import './PlayerStats.css';

function PlayerStats({ stats, career }) {
    // stats: { general, heroes, roles }

    // --- Data Prep for Roles Pie Chart ---
    const roleData = Object.entries(stats.roles || {}).map(([role, data]) => ({
        name: role.toUpperCase(),
        value: data.time_played || 0,
        games: data.games_played || 0,
        color: role === 'tank' ? '#fa9c1e' : role === 'damage' ? '#d63384' : '#00dcf5'
    })).filter(d => d.value > 0);

    // --- Data Prep for Top Heroes ---
    const topHeroes = Object.entries(stats.heroes || {})
        .map(([hero, data]) => ({
            name: hero,
            time: data.time_played || 0,
            winrate: data.winrate || 0,
            kda: data.kda || 0
        }))
        .sort((a, b) => b.time - a.time)
        .slice(0, 5);

    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        return `${hrs}H`;
    };

    const [sortConfig, setSortConfig] = useState({ key: 'time', direction: 'desc' });
    const [expandedHero, setExpandedHero] = useState(null);

    const handleSort = (key) => {
        setSortConfig(current => ({
            key,
            direction: current.key === key && current.direction === 'desc' ? 'asc' : 'desc'
        }));
    };

    // Pre-process and sort data
    const sortedHeroes = useMemo(() => {
        if (!career) return [];

        let data = Object.entries(career)
            .filter(([name]) => name !== 'all-heroes')
            .map(([heroName, heroStats]) => {
                const avg = heroStats.average || {};
                const game = heroStats.game || {};
                const time = game.time_played || 0;

                // robust winrate calc
                let winRate = game.win_percentage;
                if (winRate === undefined || winRate === null) {
                    winRate = game.games_played > 0 ? (game.games_won / game.games_played) * 100 : 0;
                }
                if (isNaN(winRate)) winRate = 0;

                return {
                    name: heroName,
                    time,
                    winRate,
                    elims: avg.eliminations_avg_per_10_min || 0,
                    dmg: avg.hero_damage_done_avg_per_10_min || 0,
                    heal: avg.healing_done_avg_per_10_min || 0,
                    deaths: avg.deaths_avg_per_10_min || 0
                };
            })
            .filter(h => h.time > 60);

        return data.sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [career, sortConfig]);

    const SortIcon = ({ column }) => {
        if (sortConfig.key !== column) return <span className="sort-icon">⇅</span>;
        return <span className="sort-icon active">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
    };

    return (
        <div className="player-stats-v2">

            {/* KPI Header */}
            <div className="kpi-row skew-box">
                <div className="kpi-stat">
                    <span className="label">WINRATE</span>
                    <span className="value" style={{ color: stats.general.winrate > 50 ? '#4ade80' : 'white' }}>
                        {stats.general.winrate}%
                    </span>
                </div>
                <div className="kpi-divider"></div>
                <div className="kpi-stat">
                    <span className="label">KDA</span>
                    <span className="value">{stats.general.kda}</span>
                </div>
                <div className="kpi-divider"></div>
                <div className="kpi-stat">
                    <span className="label">GAMES</span>
                    <span className="value">{stats.general.games_played}</span>
                </div>
                <div className="kpi-divider"></div>
                <div className="kpi-stat">
                    <span className="label">TIME PLAYED</span>
                    <span className="value">{formatTime(stats.general.time_played)}</span>
                </div>
            </div>

            <div className="charts-grid-v2">
                {/* Role Distribution */}
                <div className="chart-panel">
                    <h3 className="panel-title">ROLE BALANCE</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={roleData}
                                    cx="50%" cy="50%"
                                    innerRadius={80}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {roleData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: '#12141d', border: '1px solid #333' }}
                                    itemStyle={{ color: '#fff' }}
                                    formatter={(value) => formatTime(value)}
                                />
                                <Legend
                                    verticalAlign="bottom"
                                    height={36}
                                    iconType="circle"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Heroes Bar Chart */}
                <div className="chart-panel wide">
                    <h3 className="panel-title">TOP HEROES (TIME PLAYED)</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={topHeroes} layout="vertical" margin={{ left: 20 }}>
                                <XAxis type="number" hide />
                                <YAxis type="category" dataKey="name" stroke="#90a0b0" width={100} tick={{ fontSize: 14, fontFamily: 'Rajdhani', fontWeight: 700 }} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ background: '#12141d', border: '1px solid #fff' }}
                                />
                                <Bar dataKey="time" fill="#f99e1a" radius={[0, 4, 4, 0]} barSize={20}>
                                    {topHeroes.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 ? '#f99e1a' : '#2b3042'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Advanced Stats Table */}
            {career && (
                <div className="hero-table-section">
                    <h3 className="section-header">HERO PERFORMANCE DETAILS</h3>
                    <div className="table-responsive">
                        <table className="stats-table">
                            <thead>
                                <tr>
                                    <th className="th-hero sortable" onClick={() => handleSort('name')}>
                                        HERO <SortIcon column="name" />
                                    </th>
                                    <th className="sortable" onClick={() => handleSort('time')}>
                                        TIME <SortIcon column="time" />
                                    </th>
                                    <th className="sortable" onClick={() => handleSort('winRate')}>
                                        WIN % <SortIcon column="winRate" />
                                    </th>
                                    <th className="sortable" onClick={() => handleSort('elims')}>
                                        ELIMS/10 <SortIcon column="elims" />
                                    </th>
                                    <th className="sortable" onClick={() => handleSort('dmg')}>
                                        DMG/10 <SortIcon column="dmg" />
                                    </th>
                                    <th className="sortable" onClick={() => handleSort('heal')}>
                                        HEAL/10 <SortIcon column="heal" />
                                    </th>
                                    <th className="sortable" onClick={() => handleSort('deaths')}>
                                        DEATHS/10 <SortIcon column="deaths" />
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedHeroes.map((hero) => {
                                    // Find original raw data for deep dive
                                    const rawHeroData = career[hero.name] || {};
                                    const specificStats = rawHeroData.hero_specific || {};
                                    const isExpanded = expandedHero === hero.name;

                                    return (
                                        <>
                                            <tr
                                                key={hero.name}
                                                onClick={() => setExpandedHero(isExpanded ? null : hero.name)}
                                                className={isExpanded ? 'expanded' : ''}
                                            >
                                                <td className="hero-col">
                                                    <div className="hero-cell-flex">
                                                        <span className="expand-indicator"></span>
                                                        <img src={`https://overfast-api.tekrop.fr/static/heroes/${hero.name}_portrait.png`}
                                                            onError={(e) => e.target.style.display = 'none'}
                                                            alt="" className="mini-hero-img" />
                                                        {hero.name}
                                                    </div>
                                                </td>
                                                <td className="mono-stat">{formatTime(hero.time)}</td>
                                                <td className={hero.winRate >= 50 ? 'pos mono-stat' : 'neg mono-stat'}>{Math.round(hero.winRate)}%</td>
                                                <td className="mono-stat">{hero.elims.toFixed(1)}</td>
                                                <td className="mono-stat">{hero.dmg.toFixed(0)}</td>
                                                <td className="mono-stat">{hero.heal.toFixed(0)}</td>
                                                <td className="mono-stat">{hero.deaths.toFixed(1)}</td>
                                            </tr>
                                            {isExpanded && (
                                                <tr className="hero-expanded-row">
                                                    <td colSpan={7}>
                                                        <div className="hero-specific-container">
                                                            <div className="specific-header">HERO SPECIFIC DATA // {hero.name}</div>

                                                            {/* Grouped Stats Grid */}
                                                            <div className="specific-groups">
                                                                {/* Best In Game */}
                                                                <div className="stat-group">
                                                                    <div className="group-title">BEST IN GAME</div>
                                                                    {Object.entries(specificStats)
                                                                        .filter(([key]) => key.includes('_most_in_game'))
                                                                        .map(([key, value]) => (
                                                                            <div key={key} className="spec-stat-row">
                                                                                <span className="label">{key.replace('_most_in_game', '').replace(/_/g, ' ')}</span>
                                                                                <span className="value">{typeof value === 'number' ? value.toLocaleString() : value}</span>
                                                                            </div>
                                                                        ))}
                                                                </div>

                                                                {/* Averages */}
                                                                <div className="stat-group">
                                                                    <div className="group-title">AVG / 10 MIN</div>
                                                                    {Object.entries(specificStats)
                                                                        .filter(([key]) => key.includes('_avg_per_10_min'))
                                                                        .map(([key, value]) => (
                                                                            <div key={key} className="spec-stat-row">
                                                                                <span className="label">{key.replace('_avg_per_10_min', '').replace(/_/g, ' ')}</span>
                                                                                <span className="value">{typeof value === 'number' ? value.toFixed(1) : value}</span>
                                                                            </div>
                                                                        ))}
                                                                </div>

                                                                {/* Totals/Misc */}
                                                                <div className="stat-group">
                                                                    <div className="group-title">TOTALS & MISC</div>
                                                                    {Object.entries(specificStats)
                                                                        .filter(([key]) => !key.includes('_most_in_game') && !key.includes('_avg_per_10_min'))
                                                                        .map(([key, value]) => (
                                                                            <div key={key} className="spec-stat-row">
                                                                                <span className="label">{key.replace(/_/g, ' ')}</span>
                                                                                <span className="value">{typeof value === 'number' ? (Number.isInteger(value) ? value.toLocaleString() : value.toFixed(1)) : value}</span>
                                                                            </div>
                                                                        ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

        </div>
    );
}

export default PlayerStats;
