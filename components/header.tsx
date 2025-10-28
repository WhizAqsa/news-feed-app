"use client"

import type React from "react"

import { useState } from "react"
import { Search, Moon, Sun } from "lucide-react"

interface HeaderProps {
  onSearch: (query: string) => void
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
  isDark: boolean
  onThemeToggle: () => void
}

export default function Header({
  onSearch,
  categories,
  selectedCategory,
  onCategoryChange,
  isDark,
  onThemeToggle,
}: HeaderProps) {
  const [searchInput, setSearchInput] = useState("")

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchInput)
  }

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-6">
        {/* Logo and Theme Toggle */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-primary">📰 NewsHub</h1>
          <button
            onClick={onThemeToggle}
            className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search news articles..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
          </div>
        </form>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
