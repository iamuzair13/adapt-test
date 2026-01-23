'use client'
import { HTMLEditor } from "@/components/html-editor" 
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SendIcon, UsersIcon, EyeIcon, FileTextIcon,Loader2 } from "lucide-react"
import { useState } from "react"
import { User } from "@/utils/types"
import { sendBulkEmailApi, BulkEmailData } from "@/apis/bulk-email"
import {  toastError } from "@/utils/toast"

interface BulkEmailModelProps {
  open: boolean
  onClose: () => void
  selectedUsers: User[]
}

const BulkEmailModel = ({ open, onClose, selectedUsers }: BulkEmailModelProps) => {
  const [subject, setSubject] = useState("")
  const [emailContent, setEmailContent] = useState("")
  const [activeTab, setActiveTab] = useState("compose")
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [successCount, setSuccessCount] = useState(0)
  const [failedCount, setFailedCount] = useState(0)
  const handleSendEmail = async () => {
    if (!subject.trim() || !emailContent.trim()) {
      toastError("Please fill in both subject and email content")
      return
    }

    // Show confirmation dialog first
    setShowConfirmDialog(true)
  }

  const confirmSendEmail = async () => {
    setIsLoading(true)
    setShowConfirmDialog(false)
    
    try {
      // Prepare the email data
      const emailData: BulkEmailData = {
        subject: subject.trim(),
        content: emailContent,
        recipients: selectedUsers.map(user => ({
          id: user._id,
          name: user.name,
          email: user.email
        }))
      }

      // Send bulk email via API
      const response = await sendBulkEmailApi(emailData)
      
      if (response.success) {
        setIsSuccess(true)
        onClose()
        setSuccessCount(response.sentCount)
        setFailedCount(response.failedCount)
        // Reset form
        setSubject("")
        setEmailContent("")
      } else {
        toastError(response.message || "Failed to send bulk email")
      }
    } catch (error) {
      console.error("Error sending bulk email:", error)
      toastError("Failed to send bulk email. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    if (!isLoading) {
      onClose()
      setSubject("")
      setEmailContent("")
      setActiveTab("compose")
    }
  }

  const getPreviewContent = () => {
    if (!emailContent) return ""
    
    // Replace [Name] placeholder with first user's name for preview
    const firstName = selectedUsers[0]?.name || "User"
    return emailContent.replace(/\[Name\]/g, firstName)
  }

  const handleExportEmailData = () => {
    const emailData = {
      subject: subject,
      content: emailContent,
      recipients: selectedUsers.map(user => ({
        name: user.name,
        email: user.email,
        role: user.isAdmin ? "Admin" : user.isManager ? "Manager" : user.isTeam ? "Team" : "User"
      }))
    }

    const csvContent = [
      ["Subject", emailData.subject],
      ["Content", emailData.content],
      [],
      ["Recipients"],
      ["Name", "Email", "Role"],
      ...emailData.recipients.map(r => [r.name, r.email, r.role])
    ].map(row => row.map(cell => `"${cell}"`).join(",")).join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `bulk-email-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <SendIcon className="h-5 w-5" />
              Send Bulk Email ({selectedUsers.length} recipients)
            </DialogTitle>
          </DialogHeader>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="compose" className="flex items-center gap-2">
                <FileTextIcon className="h-4 w-4" />
                Compose
              </TabsTrigger>
              <TabsTrigger value="preview" className="flex items-center gap-2">
                <EyeIcon className="h-4 w-4" />
                Preview
              </TabsTrigger>
              <TabsTrigger value="recipients" className="flex items-center gap-2">
                <UsersIcon className="h-4 w-4" />
                Recipients
              </TabsTrigger>
            </TabsList>

            <TabsContent value="compose" className="space-y-6 mt-6">
              {/* Recipients Summary */}
              <div className="bg-blue-50 p-4 rounded-lg border">
                <div className="flex items-center gap-2 mb-3">
                  <UsersIcon className="h-5 w-5 text-blue-600" />
                  <Label className="text-sm font-medium text-blue-800">
                    Recipients ({selectedUsers.length})
                  </Label>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedUsers.map((user) => (
                    <Badge key={user._id} variant="secondary" className="text-xs">
                      {user.name} ({user.email})
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Email Subject */}
              <div className="space-y-2">
                <Label htmlFor="email-subject">Email Subject *</Label>
                <Input
                  id="email-subject"
                  placeholder="Enter email subject..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full"
                />
              </div>

              {/* Email Content */}
              <div className="space-y-2">
                <Label>Email Content *</Label>
                <div className="text-sm text-muted-foreground mb-2">
                  Use [Name] as a placeholder for the recipient&apos;s name
                </div>
                <HTMLEditor
                  initialContent="<p>Dear [Name],</p><p><br></p><p>Your email content here...</p><p><br></p><p>Best regards,<br>PilotShala Team</p>"
                  onChange={setEmailContent}
                  editorClassName="min-h-[300px]"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={handleExportEmailData}
                  disabled={!subject.trim() || !emailContent.trim()}
                  size="sm"
                >
                  Export Email Data
                </Button>
                
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={handleClose}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSendEmail}
                    disabled={isLoading || !subject.trim() || !emailContent.trim()}
                    className="min-w-[120px]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <SendIcon className="h-4 w-4 mr-2" />
                        Send Email
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="preview" className="mt-6">
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg border">
                  <h3 className="font-medium mb-2">Preview (showing first recipient)</h3>
                  <div className="bg-white p-4 rounded border">
                    <div className="mb-4">
                      <strong>To:</strong> {selectedUsers[0]?.email || "No recipients"}
                    </div>
                    <div className="mb-4">
                      <strong>Subject:</strong> {subject || "No subject"}
                    </div>
                    <div className="border-t pt-4">
                      <div 
                        className="prose max-w-none"
                        dangerouslySetInnerHTML={{ __html: getPreviewContent() }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="recipients" className="mt-6">
              <div className="space-y-4">
                <h3 className="font-medium">Recipients List</h3>
                <div className="bg-gray-50 p-4 rounded-lg border">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedUsers.map((user) => (
                      <div key={user._id} className="bg-white p-3 rounded border">
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Role: {user.isAdmin ? "Admin" : user.isManager ? "Manager" : user.isTeam ? "Team" : "User"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={isSuccess} onOpenChange={setIsSuccess}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Bulk Email Sent Successfully</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Bulk email has been sent successfully to {successCount} recipients and failed to send to {failedCount} recipients.
          </DialogDescription>
          <div className="flex justify-end">
            <Button onClick={() => setIsSuccess(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Bulk Email</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Are you sure you want to send this email to <strong>{selectedUsers.length} recipients</strong>?
            </p>
            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800">
                <strong>Subject:</strong> {subject}
              </p>
              <p className="text-sm text-yellow-800 mt-1">
                This action cannot be undone.
              </p>
            </div>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setShowConfirmDialog(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={confirmSendEmail}
                disabled={isLoading}
                className="min-w-[100px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Email"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
     
    </>
  )
}

export default BulkEmailModel