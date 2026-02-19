import { ArtworkResponse } from "../types/artwork";

const BASE_URL = "https://api.artic.edu/api/v1/artworks";

export const artworkService = {
  /**
   * Fetches a paginated list of artworks.
   */
  async getArtworks(page: number, limit: number = 12): Promise<ArtworkResponse> {
    const response = await fetch(`${BASE_URL}?page=${page}&limit=${limit}`);
    if (!response.ok) {
      throw new Error("Failed to fetch artworks");
    }
    return response.json();
  }
};