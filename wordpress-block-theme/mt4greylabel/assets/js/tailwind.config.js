/* MT4GreyLabel.io brand design tokens */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#00FF88',
          dark: '#00CC6A',
          soft: '#00CC6A',
          ink: '#0B1221'
        },
        navy: {
          DEFAULT: '#121A2E',
          deep: '#0B1221',
          card: '#121A2E',
          mute: '#A8B2C7',
          border: '#26344B'
        },
        mist: {
          DEFAULT: '#F4F7FB',
          border: '#DCE3EF',
          body: '#26344B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'Inter', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        thm: '10px',
        pill: '50px'
      },
      boxShadow: {
        thm: '0 0 30px rgba(0,0,0,0.1)',
        'thm-lg': '0 0 50px rgba(0,0,0,0.06)',
        brand: '0 0 30px rgba(0,255,136,0.25)'
      },
      maxWidth: {
        site: '1400px',
        content: '1200px'
      }
    }
  }
};
