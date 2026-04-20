import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type Profile = Tables<"profiles">;
type UserPreferences = Tables<"user_preferences">;

export interface ProfileUpdate {
  full_name?: string;
  avatar_url?: string;
}

export interface PreferencesUpdate {
  email_notifications?: boolean;
  daily_reminders?: boolean;
  milestone_alerts?: boolean;
}

export const settingsService = {
  async getProfile(): Promise<Profile | null> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Not authenticated");

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userData.user.id)
      .single();

    console.log("getProfile:", { data, error });
    if (error) throw error;

    return data;
  },

  async updateProfile(updates: ProfileUpdate): Promise<Profile> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Not authenticated");

    const { data, error } = await supabase
      .from("profiles")
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq("id", userData.user.id)
      .select()
      .single();

    console.log("updateProfile:", { data, error });
    if (error) throw error;

    return data;
  },

  async getPreferences(): Promise<UserPreferences | null> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Not authenticated");

    const { data, error } = await supabase
      .from("user_preferences")
      .select("*")
      .eq("user_id", userData.user.id)
      .maybeSingle();

    console.log("getPreferences:", { data, error });
    if (error) throw error;

    // Auto-create if not exists
    if (!data) {
      return await this.createPreferences();
    }

    return data;
  },

  async createPreferences(): Promise<UserPreferences> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Not authenticated");

    const { data, error } = await supabase
      .from("user_preferences")
      .insert({
        user_id: userData.user.id
      })
      .select()
      .single();

    console.log("createPreferences:", { data, error });
    if (error) throw error;

    return data;
  },

  async updatePreferences(updates: PreferencesUpdate): Promise<UserPreferences> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Not authenticated");

    const { data, error } = await supabase
      .from("user_preferences")
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq("user_id", userData.user.id)
      .select()
      .single();

    console.log("updatePreferences:", { data, error });
    if (error) throw error;

    return data;
  },

  async uploadAvatar(file: File): Promise<string> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Not authenticated");

    const fileExt = file.name.split(".").pop();
    const fileName = `${userData.user.id}-${Date.now()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    return data.publicUrl;
  },

  async deleteAccount(): Promise<void> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Not authenticated");

    // Delete user data (cascade will handle related records)
    const { error: profileError } = await supabase
      .from("profiles")
      .delete()
      .eq("id", userData.user.id);

    if (profileError) throw profileError;

    // Sign out
    await supabase.auth.signOut();
  }
};