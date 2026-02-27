import { logger } from "../utils/logger.js";

interface SearchResult {
  title: string;
  url: string;
  content: string;
}

export const tavilyService = {
  async search(query: string, maxResults = 5): Promise<SearchResult[]> {
    const apiKey = process.env.TAVILY_API_KEY;
    if (!apiKey) {
      logger.warn("tavily", "TAVILY_API_KEY not set, returning empty results");
      return [];
    }

    try {
      const response = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: apiKey,
          query,
          max_results: maxResults,
          search_depth: "basic",
        }),
      });

      if (!response.ok) {
        throw new Error(`Tavily API error: ${response.status}`);
      }

      const data = await response.json();
      return (data.results || []).map((r: any) => ({
        title: r.title,
        url: r.url,
        content: r.content,
      }));
    } catch (error) {
      logger.error("tavily", "Search failed", error);
      return [];
    }
  },

  async scrapeUrl(url: string): Promise<string> {
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "vgit/1.0" },
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const html = await response.text();
      // Simple HTML to text extraction
      return html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 10000);
    } catch (error) {
      logger.error("tavily", `Scrape failed for ${url}`, error);
      return `Failed to scrape URL: ${(error as Error).message}`;
    }
  },
};
