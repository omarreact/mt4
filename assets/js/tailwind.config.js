/* Tradebro design language — extracted 2026-12-08 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#50fa7b',
          dark: '#0dcb52',
          soft: '#6af79d',
          ink: '#051509'
        },
        navy: {
          DEFAULT: '#0a0e29',
          deep: '#000420',
          card: '#111736',
          mute: '#a4a6b4',
          border: '#1a1e37'
        },
        mist: {
          DEFAULT: '#f1f7f3',
          border: '#e1e7e3',
          body: '#646966'
        }
      },
      fontFamily: {
        sans: ['Hanken Grotesk', 'system-ui', 'sans-serif'],
        display: ['Moderustic', 'Hanken Grotesk', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        thm: '10px',
        pill: '50px'
      },
      boxShadow: {
        thm: '0 0 30px rgba(0,0,0,0.1)',
        'thm-lg': '0 0 50px rgba(0,0,0,0.06)',
        brand: '0 0 30px rgba(80,250,123,0.35)'
      },
      maxWidth: {
        site: '1400px',
        content: '1200px'
      }
    }
  }
};
