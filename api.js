const API_URL = "https://hyperchirp.vercel.app/api/chirps";

export async function getWaves(limit = 100) {
  const response = await fetch(`${API_URL}?limit=${limit}`);

  if (!response.ok) {
    throw new Error(`Could not fetch waves: ${response.status}`);
  }

  return response.json();
}
