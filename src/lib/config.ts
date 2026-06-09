/**
 * URL of the secure Inspectra application.
 *
 * Set VITE_INSPECTRA_APP_URL in your .env file (see .env.example).
 * Falls back to a placeholder so the build never silently breaks.
 */
export const INSPECTRA_APP_URL =
  import.meta.env.VITE_INSPECTRA_APP_URL ?? 'https://app.inspectra.com'
