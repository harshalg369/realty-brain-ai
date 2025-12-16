import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Building2, User, Shield, Bell } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Settings() {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: 'Settings saved',
      description: 'Your settings have been updated successfully.',
    });
  };

  return (
    <DashboardLayout title="Settings">
      <div className="space-y-6 max-w-3xl">
        {/* Company Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">Company Information</CardTitle>
            </div>
            <CardDescription>
              Manage your company details and preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input 
                  id="company-name" 
                  defaultValue={user?.companyName} 
                  placeholder="Enter company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company-id">Company ID</Label>
                <Input 
                  id="company-id" 
                  value={user?.companyId} 
                  disabled 
                  className="bg-muted"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Profile */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">User Profile</CardTitle>
            </div>
            <CardDescription>
              Update your personal information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  defaultValue={user?.name} 
                  placeholder="Enter your name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email"
                  defaultValue={user?.email} 
                  placeholder="Enter your email"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Label>Role:</Label>
              <Badge variant="outline" className="capitalize">
                {user?.role}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Access & Permissions */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">Access & Permissions</CardTitle>
            </div>
            <CardDescription>
              View your current access level and permissions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="text-sm">View Dashboard</span>
                <Badge variant="outline" className="text-success">Allowed</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="text-sm">View Inventory</span>
                <Badge variant="outline" className="text-success">Allowed</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="text-sm">Upload Data</span>
                <Badge variant="outline" className={user?.role === 'owner' ? "text-success" : "text-destructive"}>
                  {user?.role === 'owner' ? 'Allowed' : 'Not Allowed'}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="text-sm">Take Actions</span>
                <Badge variant="outline" className={user?.role === 'owner' ? "text-success" : "text-destructive"}>
                  {user?.role === 'owner' ? 'Allowed' : 'Read Only'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">Notification Preferences</CardTitle>
            </div>
            <CardDescription>
              Configure how you receive alerts and notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Dead Stock Alerts</p>
                <p className="text-xs text-muted-foreground">
                  Get notified when items become dead stock
                </p>
              </div>
              <Badge variant="outline">Enabled</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Reorder Warnings</p>
                <p className="text-xs text-muted-foreground">
                  Alerts when stock falls below reorder point
                </p>
              </div>
              <Badge variant="outline">Enabled</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Weekly Reports</p>
                <p className="text-xs text-muted-foreground">
                  Receive weekly summary reports via email
                </p>
              </div>
              <Badge variant="secondary">Disabled</Badge>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
