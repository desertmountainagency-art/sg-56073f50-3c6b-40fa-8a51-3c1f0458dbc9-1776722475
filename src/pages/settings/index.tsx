import { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { settingsService } from "@/services/settingsService";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { User, Bell, Shield, Upload } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type Profile = Tables<"profiles">;
type UserPreferences = Tables<"user_preferences">;

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [fullName, setFullName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [profileData, prefsData] = await Promise.all([
        settingsService.getProfile(),
        settingsService.getPreferences()
      ]);
      
      setProfile(profileData);
      setPreferences(prefsData);
      setFullName(profileData?.full_name || "");
    } catch (error) {
      console.error("Error loading settings:", error);
      toast({
        title: "Error loading settings",
        description: "Please try refreshing the page",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleProfileUpdate = async () => {
    if (!profile) return;
    
    setIsSaving(true);
    try {
      await settingsService.updateProfile({ full_name: fullName });
      setProfile({ ...profile, full_name: fullName });
      toast({
        title: "Profile updated",
        description: "Your changes have been saved"
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      toast({
        title: "Update failed",
        description: "Please try again",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !profile) return;

    setIsSaving(true);
    try {
      const avatarUrl = await settingsService.uploadAvatar(file);
      await settingsService.updateProfile({ avatar_url: avatarUrl });
      setProfile({ ...profile, avatar_url: avatarUrl });
      toast({
        title: "Avatar updated",
        description: "Your profile photo has been changed"
      });
    } catch (error) {
      console.error("Error uploading avatar:", error);
      toast({
        title: "Upload failed",
        description: "Please try again with a smaller image",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreferenceUpdate = async (key: keyof UserPreferences, value: boolean) => {
    if (!preferences) return;

    try {
      const updated = await settingsService.updatePreferences({ [key]: value });
      setPreferences(updated);
      toast({
        title: "Preference updated",
        description: "Your notification settings have been saved"
      });
    } catch (error) {
      console.error("Error updating preference:", error);
      toast({
        title: "Update failed",
        description: "Please try again",
        variant: "destructive"
      });
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await settingsService.deleteAccount();
      toast({
        title: "Account deleted",
        description: "Your account and all data have been permanently removed"
      });
      window.location.href = "/";
    } catch (error) {
      console.error("Error deleting account:", error);
      toast({
        title: "Deletion failed",
        description: "Please contact support",
        variant: "destructive"
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading settings...</p>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Settings - Aura"
        description="Manage your account and preferences"
      />
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="mb-8">
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-3">
              Settings
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your account and customize your experience
            </p>
          </div>

          <Tabs defaultValue="account" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="account" className="gap-2">
                <User className="h-4 w-4" />
                Account
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Bell className="h-4 w-4" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="privacy" className="gap-2">
                <Shield className="h-4 w-4" />
                Privacy
              </TabsTrigger>
            </TabsList>

            <TabsContent value="account" className="space-y-6">
              <Card className="ghost-border">
                <CardHeader>
                  <CardTitle>Profile</CardTitle>
                  <CardDescription>
                    Update your personal information and avatar
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={profile?.avatar_url || undefined} />
                      <AvatarFallback className="bg-accent/10 text-accent text-xl">
                        {fullName?.charAt(0) || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Label htmlFor="avatar" className="cursor-pointer">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors">
                          <Upload className="h-4 w-4" />
                          Upload photo
                        </div>
                        <Input
                          id="avatar"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleAvatarUpload}
                          disabled={isSaving}
                        />
                      </Label>
                      <p className="text-sm text-muted-foreground mt-2">
                        JPG, PNG or GIF. Max 2MB.
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Display name</Label>
                      <Input
                        id="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        disabled={isSaving}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        value={profile?.email || ""}
                        disabled
                        className="bg-muted/30"
                      />
                      <p className="text-sm text-muted-foreground">
                        Email cannot be changed. Contact support if needed.
                      </p>
                    </div>

                    <Button 
                      onClick={handleProfileUpdate}
                      disabled={isSaving || !fullName.trim()}
                      className="bg-accent hover:bg-accent/90"
                    >
                      {isSaving ? "Saving..." : "Save changes"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <Card className="ghost-border">
                <CardHeader>
                  <CardTitle>Notification preferences</CardTitle>
                  <CardDescription>
                    Choose how you want to receive updates and reminders
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="email-notifications">Email notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive updates about your journey via email
                      </p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={preferences?.email_notifications ?? true}
                      onCheckedChange={(checked) => 
                        handlePreferenceUpdate("email_notifications", checked)
                      }
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="daily-reminders">Daily reflection reminders</Label>
                      <p className="text-sm text-muted-foreground">
                        Get gentle reminders to capture your daily insights
                      </p>
                    </div>
                    <Switch
                      id="daily-reminders"
                      checked={preferences?.daily_reminders ?? true}
                      onCheckedChange={(checked) => 
                        handlePreferenceUpdate("daily_reminders", checked)
                      }
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="milestone-alerts">Milestone alerts</Label>
                      <p className="text-sm text-muted-foreground">
                        Celebrate when you reach important milestones
                      </p>
                    </div>
                    <Switch
                      id="milestone-alerts"
                      checked={preferences?.milestone_alerts ?? true}
                      onCheckedChange={(checked) => 
                        handlePreferenceUpdate("milestone_alerts", checked)
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="privacy" className="space-y-6">
              <Card className="ghost-border border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-destructive">Danger zone</CardTitle>
                  <CardDescription>
                    Permanent actions that cannot be undone
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" className="w-full sm:w-auto">
                        Delete account
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete your account
                          and remove all your data including reflections, goals, and insights.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleDeleteAccount}
                          className="bg-destructive hover:bg-destructive/90"
                        >
                          Delete my account
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}