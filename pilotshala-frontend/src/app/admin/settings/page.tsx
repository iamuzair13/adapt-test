import { Badge } from "@/components/ui/badge";
import { TableCell } from "@/components/ui/table";
import { TableBody } from "@/components/ui/table";
import { TableHead } from "@/components/ui/table";
import { TableRow } from "@/components/ui/table";
import { TableHeader } from "@/components/ui/table";
import { Table } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { AdminHeading } from "@/components/admin/admin-heading";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminHeading
        title="Settings"
        desc="Manage your platform settings and preferences."
      />

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="api">API</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Settings</CardTitle>
              <CardDescription>
                Configure general platform settings and preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="platform-name">Platform Name</Label>
                <Input id="platform-name" defaultValue="PilotShala" />
                <p className="text-sm text-muted-foreground">
                  This is the name that will be displayed throughout the
                  platform.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform-description">
                  Platform Description
                </Label>
                <Textarea
                  id="platform-description"
                  defaultValue="The leading MCQ preparation platform for pilots. Elevate your career with precision training."
                />
                <p className="text-sm text-muted-foreground">
                  This description will be used in metadata and SEO.
                </p>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="contact-email">Contact Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  defaultValue="support@PilotShala.com"
                />
                <p className="text-sm text-muted-foreground">
                  This email will be used for system notifications and user
                  support.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Default Timezone</Label>
                <Input id="timezone" defaultValue="UTC" />
                <p className="text-sm text-muted-foreground">
                  All dates and times will be displayed in this timezone by
                  default.
                </p>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    When enabled, the platform will be inaccessible to regular
                    users.
                  </p>
                </div>
                <Switch id="maintenance-mode" />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="user-registration">User Registration</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow new users to register on the platform.
                  </p>
                </div>
                <Switch id="user-registration" defaultChecked />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Appearance Settings</CardTitle>
              <CardDescription>
                Customize the look and feel of your platform.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Theme</Label>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="border rounded-md p-2 w-full h-24 bg-white"></div>
                    <Label className="cursor-pointer flex items-center gap-2">
                      <input
                        type="radio"
                        name="theme"
                        className="sr-only peer"
                        defaultChecked
                      />
                      <span className="w-4 h-4 border rounded-full flex items-center justify-center peer-checked:border-blue-600 peer-checked:border-2">
                        <span className="w-2 h-2 rounded-full bg-blue-600 peer-checked:opacity-100 opacity-0"></span>
                      </span>
                      Light
                    </Label>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="border rounded-md p-2 w-full h-24 bg-gray-900"></div>
                    <Label className="cursor-pointer flex items-center gap-2">
                      <input
                        type="radio"
                        name="theme"
                        className="sr-only peer"
                      />
                      <span className="w-4 h-4 border rounded-full flex items-center justify-center peer-checked:border-blue-600 peer-checked:border-2">
                        <span className="w-2 h-2 rounded-full bg-blue-600 peer-checked:opacity-100 opacity-0"></span>
                      </span>
                      Dark
                    </Label>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="border rounded-md p-2 w-full h-24 bg-gradient-to-b from-white to-gray-900"></div>
                    <Label className="cursor-pointer flex items-center gap-2">
                      <input
                        type="radio"
                        name="theme"
                        className="sr-only peer"
                      />
                      <span className="w-4 h-4 border rounded-full flex items-center justify-center peer-checked:border-blue-600 peer-checked:border-2">
                        <span className="w-2 h-2 rounded-full bg-blue-600 peer-checked:opacity-100 opacity-0"></span>
                      </span>
                      System
                    </Label>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Primary Color</Label>
                <div className="grid grid-cols-5 gap-4">
                  {["blue", "purple", "green", "red", "orange"].map((color) => (
                    <div
                      key={color}
                      className="flex flex-col items-center gap-2"
                    >
                      <div
                        className={`w-full h-10 rounded-md ${
                          color === "blue"
                            ? "bg-blue-600"
                            : color === "purple"
                            ? "bg-purple-600"
                            : color === "green"
                            ? "bg-green-600"
                            : color === "red"
                            ? "bg-red-600"
                            : "bg-orange-600"
                        }`}
                      ></div>
                      <Label className="cursor-pointer flex items-center gap-2">
                        <input
                          type="radio"
                          name="color"
                          className="sr-only peer"
                          defaultChecked={color === "blue"}
                        />
                        <span className="w-4 h-4 border rounded-full flex items-center justify-center peer-checked:border-blue-600 peer-checked:border-2">
                          <span className="w-2 h-2 rounded-full bg-blue-600 peer-checked:opacity-100 opacity-0"></span>
                        </span>
                        {color.charAt(0).toUpperCase() + color.slice(1)}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="logo-upload">Logo</Label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-md border flex items-center justify-center bg-gray-50">
                    <span className="text-2xl font-bold text-blue-600">A</span>
                  </div>
                  <Button variant="outline" size="sm">
                    Upload New Logo
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Recommended size: 512x512px. Max file size: 2MB.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="favicon-upload">Favicon</Label>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-md border flex items-center justify-center bg-gray-50">
                    <span className="text-xs font-bold text-blue-600">A</span>
                  </div>
                  <Button variant="outline" size="sm">
                    Upload New Favicon
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Recommended size: 32x32px. Max file size: 1MB.
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Configure system and user notification preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Email Notifications</h3>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>User Registration</Label>
                    <p className="text-sm text-muted-foreground">
                      Send welcome emails to new users
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Exam Completion</Label>
                    <p className="text-sm text-muted-foreground">
                      Send emails when users complete exams
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Payment Receipts</Label>
                    <p className="text-sm text-muted-foreground">
                      Send receipt emails for payments
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Marketing Emails</Label>
                    <p className="text-sm text-muted-foreground">
                      Send promotional emails to users
                    </p>
                  </div>
                  <Switch />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium">System Notifications</h3>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Error Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications for system errors
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>User Reports</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications for user-reported issues
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Security Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications for security events
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Configure security settings for your platform.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Authentication</h3>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Require 2FA for admin accounts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Verification</Label>
                    <p className="text-sm text-muted-foreground">
                      Require email verification for new accounts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="session-timeout">
                    Session Timeout (minutes)
                  </Label>
                  <Input id="session-timeout" type="number" defaultValue="60" />
                  <p className="text-sm text-muted-foreground">
                    Users will be logged out after this period of inactivity.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Password Policy</h3>

                <div className="space-y-2">
                  <Label htmlFor="min-password-length">
                    Minimum Password Length
                  </Label>
                  <Input
                    id="min-password-length"
                    type="number"
                    defaultValue="8"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Uppercase Letters</Label>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Numbers</Label>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Special Characters</Label>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password-expiry">
                    Password Expiry (days)
                  </Label>
                  <Input id="password-expiry" type="number" defaultValue="90" />
                  <p className="text-sm text-muted-foreground">
                    Set to 0 to disable password expiry.
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API Settings</CardTitle>
              <CardDescription>
                Manage API keys and access for integrations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>API Access</Label>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-medium">Enable API Access</p>
                    <p className="text-sm text-muted-foreground">
                      Allow external applications to access your platform via
                      API
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">API Keys</h3>
                  <Button variant="outline" size="sm">
                    Generate New Key
                  </Button>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Last Used</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">
                          Production API Key
                        </TableCell>
                        <TableCell>Apr 23, 2023</TableCell>
                        <TableCell>May 11, 2023</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="bg-green-100 text-green-800"
                          >
                            Active
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Revoke
                          </Button>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          Development API Key
                        </TableCell>
                        <TableCell>Mar 15, 2023</TableCell>
                        <TableCell>May 10, 2023</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="bg-green-100 text-green-800"
                          >
                            Active
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Revoke
                          </Button>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          Testing API Key
                        </TableCell>
                        <TableCell>Feb 02, 2023</TableCell>
                        <TableCell>Apr 18, 2023</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="bg-gray-100 text-gray-800"
                          >
                            Revoked
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" disabled>
                            Revoke
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Rate Limiting</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rate-limit">Requests per minute</Label>
                    <Input id="rate-limit" type="number" defaultValue="60" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="burst-limit">Burst limit</Label>
                    <Input id="burst-limit" type="number" defaultValue="100" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Set limits to prevent API abuse and ensure fair usage.
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
