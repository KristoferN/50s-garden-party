// ============================================
// CONFIGURATION — Edit these values to customize
// ============================================

export const config = {
  // Event details
  eventDate: new Date('2026-05-30T13:00:00'),
  
  // Email / API
  adminEmail: 'fifty@shallowdreams.com',
  // Fallback AJAX endpoint for sending mail
  mailEndpoint: 'https://shallowdreams.com',
  
  // Supabase (optional — fill in to enable DB storage)
  supabaseUrl: '',
  supabaseAnonKey: '',
  supabaseTable: 'rsvp',

  // Default language: 'sv' or 'en'
  defaultLanguage: 'sv' as 'sv' | 'en',
};
