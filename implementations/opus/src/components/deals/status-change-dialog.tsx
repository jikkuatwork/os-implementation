'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { AlertCircle } from 'lucide-react'
import type { DealStatus } from '@/types/database'

// ============================================================================
// Constants
// ============================================================================

const STATUS_OPTIONS: { value: DealStatus; label: string; description: string }[] = [
  { value: 'new', label: 'New', description: 'Just submitted, not yet reviewed' },
  { value: 'reviewing', label: 'Reviewing', description: 'Currently under review' },
  {
    value: 'meeting_scheduled',
    label: 'Meeting Scheduled',
    description: 'Meeting arranged with founders',
  },
  {
    value: 'partner_review',
    label: 'Partner Review',
    description: 'Escalated for partner evaluation',
  },
  {
    value: 'due_diligence',
    label: 'Due Diligence',
    description: 'Deep dive and verification stage',
  },
  { value: 'investment', label: 'Investment', description: 'Proceeding with investment' },
  { value: 'pass', label: 'Pass', description: 'Not proceeding with this opportunity' },
  { value: 'rejected', label: 'Rejected', description: 'Rejected after review' },
  { value: 'archived', label: 'Archived', description: 'Archived for future reference' },
]

// ============================================================================
// StatusChangeDialog Component
// ============================================================================

interface StatusChangeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentStatus: DealStatus
  dealId: string
  dealName: string
  onStatusChange: (newStatus: DealStatus, notes: string) => Promise<void>
}

export function StatusChangeDialog({
  open,
  onOpenChange,
  currentStatus,
  dealId,
  dealName,
  onStatusChange,
}: StatusChangeDialogProps) {
  const [selectedStatus, setSelectedStatus] = useState<DealStatus>(currentStatus)
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check if notes are required
  const notesRequired = selectedStatus === 'pass' || selectedStatus === 'rejected'

  const handleSubmit = async () => {
    // Validation
    if (selectedStatus === currentStatus) {
      setError('Please select a different status')
      return
    }

    if (notesRequired && !notes.trim()) {
      setError('Notes are required when passing or rejecting a deal')
      return
    }

    try {
      setLoading(true)
      setError(null)
      await onStatusChange(selectedStatus, notes)
      onOpenChange(false)
      // Reset form
      setNotes('')
      setSelectedStatus(currentStatus)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setSelectedStatus(currentStatus)
    setNotes('')
    setError(null)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" data-testid="status-change-dialog">
        <DialogHeader>
          <DialogTitle>Change Deal Status</DialogTitle>
          <DialogDescription>
            Update the status for <span className="font-medium">{dealName}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Status Selector */}
          <div className="space-y-2">
            <Label htmlFor="status">New Status</Label>
            <Select
              value={selectedStatus}
              onValueChange={(value) => setSelectedStatus(value as DealStatus)}
            >
              <SelectTrigger id="status" data-testid="status-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.value === currentStatus}
                  >
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{option.label}</span>
                      <span className="text-xs text-muted-foreground">{option.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedStatus === currentStatus && (
              <p className="text-xs text-muted-foreground">This is the current status</p>
            )}
          </div>

          {/* Notes Field */}
          <div className="space-y-2">
            <Label htmlFor="notes">
              Notes {notesRequired && <span className="text-destructive">*</span>}
            </Label>
            <Textarea
              id="notes"
              placeholder={
                notesRequired
                  ? 'Please provide a reason for this status change...'
                  : 'Optional notes about this status change...'
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              data-testid="status-notes"
            />
            {notesRequired && (
              <p className="text-xs text-muted-foreground">
                A reason is required when passing or rejecting deals
              </p>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div
              className="flex items-center gap-2 text-sm text-destructive"
              data-testid="status-error"
            >
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || selectedStatus === currentStatus}
            data-testid="status-submit"
          >
            {loading ? 'Updating...' : 'Update Status'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
