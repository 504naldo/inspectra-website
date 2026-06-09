/**
 * URL of the secure Inspectra application.
 *
 * Set VITE_INSPECTRA_APP_URL in your .env file (see .env.example).
 * Falls back to the production app URL so the build never silently breaks.
 */
export const INSPECTRA_APP_URL =
  import.meta.env.VITE_INSPECTRA_APP_URL ?? 'https://inspectra-production.up.railway.app'
