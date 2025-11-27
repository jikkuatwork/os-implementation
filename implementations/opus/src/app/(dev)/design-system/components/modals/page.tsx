'use client'

import Link from 'next/link'
import { ArrowLeft, Trash2, Archive, FileText, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useState } from 'react'
import { ConfirmationModal, FormModal, FullscreenModal } from '@/components/modals'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'

export default function ModalsPage() {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const [archiveModalOpen, setArchiveModalOpen] = useState(false)
  const [archiveLoading, setArchiveLoading] = useState(false)

  const [warningModalOpen, setWarningModalOpen] = useState(false)
  const [warningLoading, setWarningLoading] = useState(false)

  const [formModalOpen, setFormModalOpen] = useState(false)
  const [fullscreenModalOpen, setFullscreenModalOpen] = useState(false)

  const handleDelete = async () => {
    setDeleteLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setDeleteLoading(false)
    setDeleteModalOpen(false)
    toast.success('Item deleted successfully')
  }

  const handleArchive = async () => {
    setArchiveLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setArchiveLoading(false)
    setArchiveModalOpen(false)
    toast.success('Deal archived')
  }

  const handleWarning = async () => {
    setWarningLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setWarningLoading(false)
    setWarningModalOpen(false)
    toast.success('Action completed')
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/design-system">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold">Modal & Dialog System</h1>
              <p className="text-muted-foreground text-xs">
                Dialogs, alerts, and full-screen modals
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Modal & Dialog System</h2>
          <p className="text-muted-foreground mb-4">
            A comprehensive modal system built on Radix UI. Includes confirmation dialogs, form
            modals, alert dialogs, and full-screen modals with keyboard support and focus
            management.
          </p>
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm">
                <strong>Perfect for:</strong> Confirmations, forms, document viewers, destructive
                actions, and any content that needs focused attention.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Live Examples - Confirmation Modals */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Confirmation Modals</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Pre-built confirmation dialogs with loading states for destructive actions
          </p>

          <Card>
            <CardContent className="pt-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <Button variant="destructive" onClick={() => setDeleteModalOpen(true)}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Item
                </Button>
                <Button variant="secondary" onClick={() => setArchiveModalOpen(true)}>
                  <Archive className="mr-2 h-4 w-4" />
                  Archive Deal
                </Button>
                <Button variant="outline" onClick={() => setWarningModalOpen(true)}>
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Warning Action
                </Button>
              </div>

              <ConfirmationModal
                open={deleteModalOpen}
                onOpenChange={setDeleteModalOpen}
                onConfirm={handleDelete}
                title="Delete Item"
                description="Are you sure you want to delete this item? This action cannot be undone."
                confirmText="Delete"
                variant="destructive"
                isLoading={deleteLoading}
              />

              <ConfirmationModal
                open={archiveModalOpen}
                onOpenChange={setArchiveModalOpen}
                onConfirm={handleArchive}
                title="Archive Deal"
                description="This deal will be moved to the archive. You can restore it later if needed."
                confirmText="Archive"
                variant="default"
                isLoading={archiveLoading}
              />

              <ConfirmationModal
                open={warningModalOpen}
                onOpenChange={setWarningModalOpen}
                onConfirm={handleWarning}
                title="Proceed with Caution"
                description="This action may have unintended consequences. Please confirm you want to continue."
                confirmText="Continue"
                variant="warning"
                isLoading={warningLoading}
              />
            </CardContent>
          </Card>
        </section>

        {/* Live Examples - Form Modal */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Form Modal</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Modal wrapper optimized for forms with various size options
          </p>

          <Card>
            <CardContent className="pt-6">
              <Button onClick={() => setFormModalOpen(true)}>
                <FileText className="mr-2 h-4 w-4" />
                Create New Deal
              </Button>

              <FormModal
                open={formModalOpen}
                onOpenChange={setFormModalOpen}
                title="Create New Deal"
                description="Enter the details for the new investment opportunity"
                size="lg"
              >
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setFormModalOpen(false)
                    toast.success('Deal created successfully')
                  }}
                >
                  <div className="space-y-2">
                    <Label htmlFor="deal-name">Deal Name</Label>
                    <Input id="deal-name" placeholder="Acme Corp Series A" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deal-amount">Target Amount (USD)</Label>
                    <Input id="deal-amount" type="number" placeholder="1000000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deal-description">Description</Label>
                    <Textarea
                      id="deal-description"
                      placeholder="Brief description of the opportunity..."
                      className="resize-none"
                      rows={4}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setFormModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Create Deal</Button>
                  </div>
                </form>
              </FormModal>
            </CardContent>
          </Card>
        </section>

        {/* Live Examples - Fullscreen Modal */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Full-Screen Modal</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Immersive full-screen experience for documents, presentations, or detailed content
          </p>

          <Card>
            <CardContent className="pt-6">
              <Button onClick={() => setFullscreenModalOpen(true)}>
                <FileText className="mr-2 h-4 w-4" />
                View Pitch Deck
              </Button>

              <FullscreenModal
                open={fullscreenModalOpen}
                onOpenChange={setFullscreenModalOpen}
                title="Acme Corp - Series A Pitch Deck"
                description="Q4 2024 Investment Opportunity"
              >
                <div className="bg-muted flex h-full items-center justify-center rounded-lg">
                  <div className="text-center">
                    <FileText className="text-muted-foreground mx-auto mb-4 h-16 w-16" />
                    <p className="text-muted-foreground text-lg">
                      Pitch deck content would be displayed here
                    </p>
                    <p className="text-muted-foreground mt-2 text-sm">
                      PDF viewer, image carousel, or custom content
                    </p>
                  </div>
                </div>
              </FullscreenModal>
            </CardContent>
          </Card>
        </section>

        {/* Basic Dialog & Alert Dialog */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Base Components</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Lower-level dialog and alert dialog primitives for custom implementations
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Dialog</CardTitle>
                <CardDescription>General-purpose modal with close button</CardDescription>
              </CardHeader>
              <CardContent>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Open Dialog</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Dialog Title</DialogTitle>
                      <DialogDescription>
                        This is a standard dialog. Users can click outside or press ESC to close.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                      <p className="text-sm">Dialog content goes here.</p>
                    </div>
                    <DialogFooter>
                      <Button>Save Changes</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Alert Dialog</CardTitle>
                <CardDescription>Requires explicit user action to dismiss</CardDescription>
              </CardHeader>
              <CardContent>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline">Open Alert</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action requires your confirmation. You must choose an option to
                        continue.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Key Features</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Keyboard Support</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  ESC to close, Tab for focus management, Enter/Space for actions. Fully keyboard
                  accessible.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Focus Management</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Automatic focus trapping and return. Focus moves to modal content when opened.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Loading States</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Built-in loading states for async operations. Prevents dismissal during actions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Multiple Variants</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Default, destructive, and warning variants with appropriate styling.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Flexible Sizes</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Small to extra-large sizes, plus full-screen mode for immersive experiences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Smooth Animations</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Subtle fade and zoom animations for a polished user experience.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Code Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Usage Example</h3>
          <Card>
            <CardContent className="pt-6">
              <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
                <code>{`import { ConfirmationModal, FormModal, FullscreenModal } from '@/components/modals'

// Confirmation Modal
<ConfirmationModal
  open={open}
  onOpenChange={setOpen}
  onConfirm={handleDelete}
  title="Delete Item"
  description="This action cannot be undone."
  confirmText="Delete"
  variant="destructive"
  isLoading={loading}
/>

// Form Modal
<FormModal
  open={open}
  onOpenChange={setOpen}
  title="Create Deal"
  description="Enter deal details"
  size="lg"
>
  <form>{/* Your form fields */}</form>
</FormModal>

// Full-Screen Modal
<FullscreenModal
  open={open}
  onOpenChange={setOpen}
  title="Document Viewer"
>
  {/* Full-screen content */}
</FullscreenModal>`}</code>
              </pre>
            </CardContent>
          </Card>
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Best Practices</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">✅ Do</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Use alert dialogs for destructive actions</li>
                  <li>Show loading states during async operations</li>
                  <li>Keep modal content focused and concise</li>
                  <li>Provide clear action button labels</li>
                  <li>Use appropriate variants (destructive for delete)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">❌ Don't</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Stack too many modals</li>
                  <li>Put long forms in small modals</li>
                  <li>Allow dismissal during critical operations</li>
                  <li>Use modals for non-essential information</li>
                  <li>Forget to handle keyboard interactions</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t py-8">
        <div className="text-muted-foreground mx-auto max-w-6xl px-6 text-center text-sm">
          <p>
            OneSource Design System &bull; Built by <strong>opus</strong>
          </p>
        </div>
      </footer>
    </div>
  )
}
