module.exports = {
  content: [
    "./index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', 'sans-serif']
      },
      // SaraFinds ha la stessa identica logica/struttura di GlobalFinds, ma
      // l'accent color e' oro/ambra invece di ciano e i grigi sono caldi
      // (marrone) invece che freddi (blu notte).
      // Sovrascrivendo qui la scala "cyan" di Tailwind, TUTTE le classi
      // cyan-400/500/600 ecc. gia' presenti in index.html, app.js e nelle
      // altre pagine ereditano automaticamente la nuova identita' visiva,
      // senza dover editare ogni singola classe a mano. Stesso discorso per
      // gray e slate (text-gray-400, bg-gray-800, ...).
      colors: {
        cyan: {
          50:  '#fdf6e3',
          100: '#fbebc0',
          200: '#f8d989',
          300: '#f4c65c',
          400: '#f0b429',
          500: '#d9820b',
          600: '#b4630a',
          700: '#8f4d08',
          800: '#6b3a08',
          900: '#4a2806',
          950: '#2e1804',
        },
        gray: {
          50:  '#faf7f2',
          100: '#f3eee6',
          200: '#e6dccd',
          300: '#d4c6b0',
          400: '#b3a08a',
          500: '#8a7a68',
          600: '#6b5b49',
          700: '#473b2e',
          800: '#332619',
          900: '#221911',
          950: '#120c08',
        },
        slate: {
          50:  '#fbf8f3',
          100: '#f5efe5',
          200: '#e8dcc8',
          300: '#ddccb3',
          400: '#b09c81',
          500: '#a89579',
          600: '#7d6c58',
          700: '#473b2e',
          800: '#2b2015',
          900: '#1a130d',
          950: '#0d0704',
        }
      }
    }
  },
  plugins: [],
}