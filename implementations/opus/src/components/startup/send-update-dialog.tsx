'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Send, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

// ============================================================================
// Send Board Update Dialog
// ============================================================================

export interface Update {
  id: string
  title: string
  date: string
  preview: string
  recipients: number
  views: number
}

interface SendUpdateDialogProps {
  children?: React.ReactNode
  onSend?: (update: Update) => void
}

// Mock investors data
const MOCK_INVESTORS = [
  { id: '1', name: 'Horizon Ventures', access: 'Full access', checked: true },
  { id: '2', name: 'Catalyst Capital', access: 'Full access', checked: true },
  { id: '3', name: 'Michael Chen', access: 'Basic metrics', checked: true },
  { id: '4', name: 'Sarah Johnson', access: 'Basic metrics', checked: false },
  { id: '5', name: 'David Park', access: 'Basic metrics', checked: false },
]

export function SendUpdateDialog({ children, onSend }: SendUpdateDialogProps) {
  const [open, setOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [preview, setPreview] = useState(false)

  // Form state
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [recipients, setRecipients] = useState(
    MOCK_INVESTORS.filter((inv) => inv.checked).map((inv) => inv.id)
  )

  const handleSend = async () => {
    setSending(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    if (onSend) {
      const newUpdate: Update = {
        id: Date.now().toString(),
        title: title,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        preview: content.substring(0, 120) + (content.length > 120 ? '...' : ''),
        recipients: recipients.length,
        views: 0,
      }
      onSend(newUpdate)
    }

    setSending(false)
    setOpen(false)
    
    // Reset form
    setTitle('')
    setContent('')
    setPreview(false)
  }

  const toggleRecipient = (id: string) => {
    setRecipients((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    )
  }

  const selectedCount = recipients.length

  // Generate preview date
  const previewDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button className="gap-2">
            <Send className="h-4 w-4" />
            Send New Update
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Send Board Update</DialogTitle>
          <DialogDescription>
            Share your progress, metrics, and achievements with your investors
          </DialogDescription>
        </DialogHeader>

        {!preview ? (
          // Edit Mode
          <div className="space-y-6 mt-4">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Update Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., January 2025 Update"
              />
              <p className="text-xs text-muted-foreground">
                Give your update a clear, descriptive title
              </p>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label htmlFor="content">Update Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your key achievements, metrics, challenges, and next steps..."
                rows={12}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground">
                Include key metrics, milestones, challenges, and plans for next month
              </p>
            </div>

            {/* Recipients */}
            <div className="space-y-3">
              <Label>Recipients ({selectedCount} selected)</Label>
              <Card>
                <CardContent className="pt-4">
                  <div className="space-y-3">
                    {MOCK_INVESTORS.map((investor) => (
                      <div key={investor.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            id={`investor-${investor.id}`}
                            checked={recipients.includes(investor.id)}
                            onCheckedChange={() => toggleRecipient(investor.id)}
                          />
                          <label
                            htmlFor={`investor-${investor.id}`}
                            className="text-sm font-medium leading-none cursor-pointer"
                          >
                            {investor.name}
                          </label>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {investor.access}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <p className="text-xs text-muted-foreground">
                Select which investors will receive this update
              </p>
            </div>

            {/* Tip Card */}
            <Card className="bg-muted/50">
              <CardContent className="pt-4">
                <p className="text-sm text-muted-foreground">
                  💡 <strong>Pro tip:</strong> Be transparent about both wins and challenges. Investors
                  appreciate honesty and want to help you succeed. Include specific metrics and
                  concrete next steps.
                </p>
              </CardContent>
            </Card>
          </div>
        ) : (
          // Preview Mode
          <div className="space-y-6 mt-4">
            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-semibold text-lg">{title || 'Untitled Update'}</div>
                  <div className="text-sm text-muted-foreground">{previewDate}</div>
                </div>
                <div className="text-sm text-muted-foreground whitespace-pre-wrap mb-4">
                  {content || 'No content yet...'}
                </div>
                <div className="flex items-center text-xs text-muted-foreground gap-3">
                  <span>Will be sent to {selectedCount} investors</span>
                  <span>•</span>
                  <span>0 views</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="pt-4">
                <p className="text-sm text-muted-foreground">
                  This is how your update will appear to investors. Review carefully before
                  sending.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between gap-3 mt-6">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <div className="flex gap-3">
            {!preview ? (
              <Button
                variant="outline"
                onClick={() => setPreview(true)}
                disabled={!title || !content || selectedCount === 0}
                className="gap-2"
              >
                <Eye className="h-4 w-4" />
                Preview
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setPreview(false)}>
                Edit
              </Button>
            )}
            <Button
              onClick={handleSend}
              disabled={sending || !title || !content || selectedCount === 0}
              className="gap-2"
            >
              {sending ? (
                'Sending...'
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Update
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
