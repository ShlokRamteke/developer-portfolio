// Environment variables utility
// @ts-ignore - Vite environment variables
const env = import.meta.env;

export const ENV = {
  // Form
  ACCESS_KEY_FORM: env.VITE_ACCESS_KEY_FORM || '',
  
  // Google Verification
  GOOGLE_SITE_VERIFICATION: env.VITE_GOOGLE_SITE_VERIFICATION || '',
  
  // Contact
  EMAIL_ID: env.VITE_EMAIL_ID || '',
  
  // Social Profiles
  GITHUB_PROFILE_URL: env.VITE_GITHUB_PROFILE_URL || '',
  LINKEDIN_PROFILE_URL: env.VITE_LINKEDIN_PROFILE_URL || '',
  
  // Website
  WEBSITE_URL: env.VITE_WEBSITE_URL || '',

  // Analytics
  GA_MEASUREMENT_ID: env.VITE_GA_MEASUREMENT_ID || '',

  // Session Recording / Clarity
  CLARITY_ID: env.VITE_CLARITY_ID || '',
};
