'use client'

import { useState, useRef, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { X, Plus, Tag as TagIcon } from 'lucide-react'
import type { DealTag } from '@/types/database'

// ============================================================================
// Constants
// ============================================================================

const TAG_COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // orange
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange-500
]

function getRandomColor() {
  return TAG_COLORS[Math.floor(Math.random() * TAG_COLORS.length)]
}

// ============================================================================
// DealTags Component
// ============================================================================

interface DealTagsProps {
  dealId: string
  tags: DealTag[]
  fundId: string
  onAddTag: (name: string, color: string) => Promise<void>
  onRemoveTag: (tagId: string) => Promise<void>
  className?: string
}

export function DealTags({
  dealId,
  tags,
  fundId,
  onAddTag,
  onRemoveTag,
  className,
}: DealTagsProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isAdding])

  const handleAddTag = async () => {
    if (!inputValue.trim()) return

    try {
      setLoading(true)
      const color = getRandomColor()
      await onAddTag(inputValue.trim(), color)
      setInputValue('')
      setIsAdding(false)
    } catch (error) {
      console.error('Failed to add tag:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveTag = async (tagId: string) => {
    try {
      await onRemoveTag(tagId)
    } catch (error) {
      console.error('Failed to remove tag:', error)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag()
    } else if (e.key === 'Escape') {
      setIsAdding(false)
      setInputValue('')
    }
  }

  return (
    <div className={className} data-testid="deal-tags">
      <div className="flex items-center gap-2 mb-2">
        <TagIcon className="h-4 w-4 text-muted-foreground" />
        <h4 className="text-sm font-medium">Tags</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {/* Existing Tags */}
        {tags.map((tag) => (
          <Badge
            key={tag.id}
            variant="secondary"
            className="gap-1 pr-1"
            style={{
              backgroundColor: tag.tag_color ? `${tag.tag_color}20` : undefined,
              borderColor: tag.tag_color || undefined,
              color: tag.tag_color || undefined,
            }}
            data-testid={`tag-${tag.id}`}
          >
            <span>{tag.tag_name}</span>
            <button
              type="button"
              className="hover:bg-background rounded-full p-0.5 transition-colors"
              onClick={() => handleRemoveTag(tag.id)}
              data-testid={`remove-tag-${tag.id}`}
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}

        {/* Add Tag Input */}
        {isAdding ? (
          <div className="flex items-center gap-2">
            <Input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (!inputValue.trim()) {
                  setIsAdding(false)
                }
              }}
              placeholder="Tag name..."
              className="h-7 w-32 text-xs"
              disabled={loading}
              data-testid="tag-input"
            />
            <Button
              size="sm"
              variant="ghost"
              className="h-7 px-2"
              onClick={handleAddTag}
              disabled={loading || !inputValue.trim()}
              data-testid="save-tag-btn"
            >
              {loading ? 'Saving...' : 'Save'}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-7 px-2"
              onClick={() => {
                setIsAdding(false)
                setInputValue('')
              }}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="h-7 px-2 gap-1"
            onClick={() => setIsAdding(true)}
            data-testid="add-tag-btn"
          >
            <Plus className="h-3 w-3" />
            Add Tag
          </Button>
        )}
      </div>

      {tags.length === 0 && !isAdding && (
        <p className="text-xs text-muted-foreground mt-2">No tags yet</p>
      )}
    </div>
  )
}
