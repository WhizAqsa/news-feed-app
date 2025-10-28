"use server"

export async function fetchNews(query = "", category = "General", page = 1) {
  const apiKey = process.env.NEXT_PUBLIC_NEWS_API_KEY

  if (!apiKey || apiKey === "demo" || apiKey.includes("YOUR_API_KEY")) {
    return {
      articles: [],
      totalResults: 0,
      error: "API key not configured. Please add NEXT_PUBLIC_NEWS_API_KEY to your environment variables in Vercel.",
    }
  }

  try {
    const endpoint = query
      ? `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&page=${page}&pageSize=12&sortBy=publishedAt&apiKey=${apiKey}`
      : `https://newsapi.org/v2/top-headlines?category=${category.toLowerCase()}&page=${page}&pageSize=12&apiKey=${apiKey}`

    const response = await fetch(endpoint)
    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Failed to fetch news")
    }

    const data = await response.json()
    return {
      articles: data.articles || [],
      totalResults: data.totalResults || 0,
      error: null,
    }
  } catch (err) {
    return {
      articles: [],
      totalResults: 0,
      error: err instanceof Error ? err.message : "An error occurred while fetching news",
    }
  }
}
