import { Inter, Space_Mono } from 'next/font/google'

// Free, open-licence fonts (SIL OFL) loaded from Google Fonts at build time.
// The CSS variable names are kept so the rest of the app needs no changes.
export const abcRepro = Inter({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-abc-repro',
})

export const abcReproMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-abc-repro-mono',
})
