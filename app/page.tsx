"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import NewsList from "@/components/news-list"
import Loader from "@/components/loader"
import Error from "@/components/error"
import { fetchNews } from "./actions"

const CATEGORIES = ["General", "Technology", "Business", "Sports", "Health", "Entertainment"]

export default function Home() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("General")
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const handleFetchNews = async (pageNum = 1, query = "", category = "General") => {
    setLoading(true)
    setError("")
    try {
      const result = await fetchNews(query, category, pageNum)
      if (result.error) {
        setError(result.error)
      } else {
        setArticles(pageNum === 1 ? result.articles : [...articles, ...result.articles])
        setTotalResults(result.totalResults)
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError((err as Error).message)
      } else {
        setError("An error occurred")
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setPage(1)
    handleFetchNews(1, searchQuery, selectedCategory)
  }, [searchQuery, selectedCategory])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
  }

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    if (newIsDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const handleLoadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    handleFetchNews(nextPage, searchQuery, selectedCategory)
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Header
        onSearch={handleSearch}
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        isDark={isDark}
        onThemeToggle={toggleTheme}
      />

      <main className="container mx-auto px-4 py-8">
        {error && <Error message={error} />}
        {loading && page === 1 && <Loader />}

        {!loading && articles.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No articles found. Try a different search or category.</p>
          </div>
        )}

        {articles.length > 0 && <NewsList articles={articles} />}

        {articles.length > 0 && articles.length < totalResults && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity font-medium"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
