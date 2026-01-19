const BASE_URL = 'https://overfast-api.tekrop.fr';

/**
 * Fetch all heroes
 */
export async function getHeroes() {
  const response = await fetch(`${BASE_URL}/heroes`);
  if (!response.ok) throw new Error('Failed to fetch heroes');
  return response.json();
}

/**
 * Fetch hero details including abilities and lore
 */
export async function getHeroDetails(heroKey) {
  const response = await fetch(`${BASE_URL}/heroes/${heroKey}`);
  if (!response.ok) throw new Error(`Failed to fetch hero details for ${heroKey}`);
  return response.json();
}

/**
 * Search for players by name (BattleTag or Username)
 * Note: BattleTag '#' should be converted to '-' before calling this, 
 * but this function handles raw input too.
 */
export async function searchPlayer(name) {
  // Ensure '#' is replaced by '-'
  const safeName = name.replace('#', '-');
  const response = await fetch(`${BASE_URL}/players?name=${safeName}&limit=20`);
  if (!response.ok) throw new Error('Failed to search players');
  return response.json();
}

/**
 * Fetch player career summary (ranks, endorsement, etc)
 */
export async function getPlayerSummary(playerId) {
  const response = await fetch(`${BASE_URL}/players/${playerId}/summary`);
  if (!response.ok) {
    if (response.status === 404) return null; // Player not found or private
    throw new Error('Failed to fetch player summary');
  }
  return response.json();
}

/**
 * Fetch full player stats (heroes, roles, etc)
 * Updated to support filtering
 */
export async function getPlayerStats(playerId, gamemode = 'competitive', platform = 'pc') {
  const query = `?gamemode=${gamemode}&platform=${platform}`;
  const response = await fetch(`${BASE_URL}/players/${playerId}/stats/summary${query}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    if (response.status === 429) throw new Error('RATE_LIMIT');
    if (response.status >= 500) throw new Error('API_ERROR');
    throw new Error('Failed to fetch player stats');
  }
  return response.json();
}

/**
 * Fetch all maps
 */
export async function getMaps() {
  const response = await fetch(`${BASE_URL}/maps`);
  if (!response.ok) throw new Error('Failed to fetch maps');
  return response.json();
}
/**
 * Fetch DEEP career stats (specific hero stats like 'Shatter Kills')
 */
export async function getPlayerCareerStats(playerId, gamemode = 'competitive', platform = 'pc') {
  const query = `?gamemode=${gamemode}&platform=${platform}`;
  const response = await fetch(`${BASE_URL}/players/${playerId}/stats/career${query}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error('Failed to fetch career stats');
  }
  return response.json();
}

// Helper to get image URLs if needed differently
export const getHeroImage = (heroKey) => `${BASE_URL}/heroes/${heroKey}/portrait`;
