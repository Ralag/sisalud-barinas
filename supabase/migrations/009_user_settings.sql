-- Migration 009: User Settings (Theme and Notifications)
-- Adhiriendo a las PLACEHOLDERSRULES.md: Conexiones reales a BD para estados de UI.

-- Add new columns to user_profiles
ALTER TABLE user_profiles
ADD COLUMN IF NOT EXISTS theme VARCHAR(20) DEFAULT 'light',
ADD COLUMN IF NOT EXISTS notify_email BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS notify_browser BOOLEAN DEFAULT false;

-- Update existing records to default values
UPDATE user_profiles
SET 
    theme = 'light',
    notify_email = true,
    notify_browser = false
WHERE theme IS NULL;
