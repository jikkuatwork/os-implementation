'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { MessageSquare, Trash2, Edit2, Send } from 'lucide-react'
import { formatRelativeTime } from '@/lib/utils'
import { useAuth } from '@/contexts/auth'
import { getUserProfileById } from '@/lib/mock-data'
import type { DealComment } from '@/types/database'

// ============================================================================
// DealComments Component
// ============================================================================

interface DealCommentsProps {
  dealId: string
  comments: DealComment[]
  onAddComment: (content: string, isInternal: boolean) => Promise<void>
  onDeleteComment: (commentId: string) => Promise<void>
  className?: string
}

export function DealComments({
  dealId,
  comments,
  onAddComment,
  onDeleteComment,
  className,
}: DealCommentsProps) {
  const { user } = useAuth()
  const [newComment, setNewComment] = useState('')
  const [isInternal, setIsInternal] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!newComment.trim()) return

    try {
      setSubmitting(true)
      await onAddComment(newComment, isInternal)
      setNewComment('')
    } catch (error) {
      console.error('Failed to add comment:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return

    try {
      await onDeleteComment(commentId)
    } catch (error) {
      console.error('Failed to delete comment:', error)
    }
  }

  // Sort comments by created_at descending (newest first)
  const sortedComments = [...comments].sort((a, b) => {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })

  return (
    <Card className={className} data-testid="deal-comments">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Comments ({comments.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add Comment Form */}
        <div className="space-y-3">
          <Textarea
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={3}
            disabled={submitting}
            data-testid="comment-textarea"
          />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="internal-comment"
                checked={isInternal}
                onChange={(e) => setIsInternal(e.target.checked)}
                className="rounded border-gray-300"
                data-testid="internal-checkbox"
              />
              <label htmlFor="internal-comment" className="text-sm text-muted-foreground">
                Internal (not visible to startup)
              </label>
            </div>
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={!newComment.trim() || submitting}
              data-testid="submit-comment-btn"
            >
              <Send className="mr-2 h-4 w-4" />
              {submitting ? 'Posting...' : 'Post Comment'}
            </Button>
          </div>
        </div>

        <Separator />

        {/* Comments List */}
        {sortedComments.length > 0 ? (
          <div className="space-y-4">
            {sortedComments.map((comment) => {
              const isAuthor = user?.id === comment.author_id
              const authorProfile = getUserProfileById(comment.author_id)
              const authorName = authorProfile
                ? `${authorProfile.first_name} ${authorProfile.last_name}`
                : 'Unknown'
              const authorInitial = authorName.charAt(0).toUpperCase()

              return (
                <div
                  key={comment.id}
                  className="flex gap-3 group"
                  data-testid={`comment-${comment.id}`}
                >
                  {/* Avatar */}
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <div className="bg-primary text-primary-foreground flex items-center justify-center w-full h-full text-sm font-medium">
                      {authorInitial}
                    </div>
                  </Avatar>

                  {/* Comment Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{authorName}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatRelativeTime(comment.created_at)}
                      </span>
                      {comment.is_internal && (
                        <Badge variant="outline" className="text-xs">
                          Internal
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-foreground whitespace-pre-wrap break-words">
                      {comment.content}
                    </p>
                  </div>

                  {/* Actions */}
                  {isAuthor && (
                    <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(comment.id)}
                        className="h-8 w-8 p-0"
                        data-testid={`delete-comment-${comment.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No comments yet</p>
            <p className="text-sm">Be the first to add a comment</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
