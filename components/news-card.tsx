"use client"

import { ExternalLink, Calendar } from "lucide-react"

interface Article {
  source: { id: string | null; name: string }
  author: string | null
  title: string
  description: string | null
  url: string
  urlToImage: string | null
  publishedAt: string
  content: string | null
}

interface NewsCardProps {
  article: Article
}

export default function NewsCard({ article }: NewsCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const truncateText = (text: string | null, length: number) => {
    if (!text) return ""
    return text.length > length ? text.substring(0, length) + "..." : text
  }

  return (
    <article className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      {/* Image */}
      <div className="relative w-full h-48 bg-muted overflow-hidden">
        {article.urlToImage ? (
          <img
            src={article.urlToImage || "/placeholder.svg"}
            alt={article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
            <span className="text-muted-foreground text-4xl">📰</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Source and Date */}
        <div className="flex items-center justify-between mb-2 text-xs text-muted-foreground">
          <span className="font-semibold">{article.source.name}</span>
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            {formatDate(article.publishedAt)}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold mb-2 line-clamp-2 text-card-foreground">{article.title}</h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 flex-grow line-clamp-3">
          {truncateText(article.description, 150)}
        </p>

        {/* Author */}
        {article.author && <p className="text-xs text-muted-foreground mb-4">By {article.author}</p>}

        {/* Read More Button */}
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors mt-auto"
        >
          Read Full Article
          <ExternalLink size={16} />
        </a>
      </div>
    </article>
  )
}
