---
title: User Settings
status: done
priority: medium
type: feature
tags: [settings, profile, notifications]
created_by: agent
created_at: 2026-04-20T21:37:26Z
position: 6
---

## Notes
A dedicated settings page where users can manage their account details and customize their notification preferences. Follows the serene, minimal aesthetic of Aura.

Requirements:
- Account management (name, email, avatar)
- Notification preferences (email, daily reminders, milestone alerts)
- Privacy and data controls
- Matches the transcendent minimalism design language

## Checklist
- [x] Create settings page at src/pages/settings/index.tsx
- [x] Build settings component with Account and Notifications tabs
- [x] Add user_preferences table to database with RLS policies
- [x] Create settingsService for profile and preference updates
- [x] Add notification preference toggles (email, daily reminders, milestone alerts)
- [x] Include profile photo upload capability
- [x] Add privacy controls section

## Acceptance
- User can update their display name and account details
- User can configure notification preferences and they persist
- Settings page is accessible and matches Aura's serene design