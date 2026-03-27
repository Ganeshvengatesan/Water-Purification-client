/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    /* ── Container ─────────────────────────────────────────── */
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm:  '1.5rem',
        lg:  '3rem',
        xl:  '4rem',
        '2xl': '5rem',
      },
    },

    extend: {
      /* ── Font Families ───────────────────────────────────── */
      fontFamily: {
        sans:    ['Inter',   'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        accent:  ['Outfit',  'system-ui', 'sans-serif'],
        mono:    ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },

      /* ── Font Sizes (mirroring CSS tokens) ───────────────── */
      fontSize: {
        'xs':   ['0.6875rem', { lineHeight: '1.5',   letterSpacing: '0.025em' }],   /* 11px */
        'sm':   ['0.8125rem', { lineHeight: '1.5',   letterSpacing: '0.01em'  }],   /* 13px */
        'base': ['0.9375rem', { lineHeight: '1.65',  letterSpacing: '0'       }],   /* 15px */
        'md':   ['1rem',      { lineHeight: '1.65',  letterSpacing: '0'       }],   /* 16px */
        'lg':   ['1.125rem',  { lineHeight: '1.375', letterSpacing: '-0.01em' }],   /* 18px */
        'xl':   ['1.25rem',   { lineHeight: '1.375', letterSpacing: '-0.01em' }],   /* 20px */
        '2xl':  ['1.5rem',    { lineHeight: '1.2',   letterSpacing: '-0.02em' }],   /* 24px */
        '3xl':  ['1.875rem',  { lineHeight: '1.2',   letterSpacing: '-0.025em'}],   /* 30px */
        '4xl':  ['2.25rem',   { lineHeight: '1.1',   letterSpacing: '-0.03em' }],   /* 36px */
        '5xl':  ['3rem',      { lineHeight: '1.05',  letterSpacing: '-0.03em' }],   /* 48px */
        '6xl':  ['3.75rem',   { lineHeight: '1.0',   letterSpacing: '-0.04em' }],   /* 60px */
        '7xl':  ['4.5rem',    { lineHeight: '1.0',   letterSpacing: '-0.04em' }],   /* 72px */
        '8xl':  ['6rem',      { lineHeight: '1.0',   letterSpacing: '-0.05em' }],   /* 96px */
      },

      /* ── Font Weights ────────────────────────────────────── */
      fontWeight: {
        light:     '300',
        regular:   '400',
        medium:    '500',
        semibold:  '600',
        bold:      '700',
        extrabold: '800',
        black:     '900',
      },

      /* ── Line Heights ────────────────────────────────────── */
      lineHeight: {
        tight:   '1.2',
        snug:    '1.375',
        normal:  '1.5',
        relaxed: '1.65',
        loose:   '1.8',
      },

      /* ── Letter Spacing ──────────────────────────────────── */
      letterSpacing: {
        tighter:  '-0.04em',
        tight:    '-0.025em',
        snug:     '-0.01em',
        normal:   '0',
        wide:     '0.025em',
        wider:    '0.05em',
        widest:   '0.1em',
      },

      /* ── Colors ──────────────────────────────────────────── */
      colors: {
        /* Brand Palette */
        brand: {
          50:  '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },
        /* Water / Cyan */
        water: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c2d42',
          950: '#082f49',
        },
        /* Neutral / Slate */
        slate: {
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        /* Success */
        success: { 50: '#f0fdf4', 100: '#dcfce7', 500: '#22c55e', 600: '#16a34a', 900: '#14532d' },
        /* Warning */
        warning: { 50: '#fffbeb', 100: '#fef3c7', 500: '#f59e0b', 600: '#d97706', 900: '#78350f' },
        /* Danger */
        danger:  { 50: '#fff1f2', 100: '#ffe4e6', 500: '#ef4444', 600: '#dc2626', 900: '#7f1d1d' },
      },

      /* ── Spacing Additions ───────────────────────────────── */
      spacing: {
        '18':  '4.5rem',   /* 72px  */
        '22':  '5.5rem',   /* 88px  */
        '26':  '6.5rem',   /* 104px */
        '30':  '7.5rem',   /* 120px */
        '34':  '8.5rem',   /* 136px */
        '88':  '22rem',    /* 352px */
        '100': '25rem',    /* 400px */
        '112': '28rem',    /* 448px */
        '128': '32rem',    /* 512px */
      },

      /* ── Max Widths ──────────────────────────────────────── */
      maxWidth: {
        'xs':    '20rem',    /* 320px  */
        'sm':    '30rem',    /* 480px  */
        'md':    '48rem',    /* 768px  */
        'lg':    '64rem',    /* 1024px */
        'xl':    '80rem',    /* 1280px */
        '2xl':   '90rem',    /* 1440px */
        'screen': '100vw',
      },

      /* ── Border Radius ───────────────────────────────────── */
      borderRadius: {
        'none':  '0',
        'sm':    '0.25rem',   /*  4px */
        'md':    '0.5rem',    /*  8px */
        'lg':    '0.75rem',   /* 12px */
        'xl':    '1rem',      /* 16px */
        '2xl':   '1.5rem',    /* 24px */
        '3xl':   '2rem',      /* 32px */
        '4xl':   '2.5rem',    /* 40px */
        'full':  '9999px',
      },

      /* ── Box Shadow ──────────────────────────────────────── */
      boxShadow: {
        'xs':  '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'sm':  '0 1px 3px 0 rgb(0 0 0 / 0.10), 0 1px 2px -1px rgb(0 0 0 / 0.10)',
        'md':  '0 4px 6px -1px rgb(0 0 0 / 0.10), 0 2px 4px -2px rgb(0 0 0 / 0.10)',
        'lg':  '0 10px 15px -3px rgb(0 0 0 / 0.10), 0 4px 6px -4px rgb(0 0 0 / 0.10)',
        'xl':  '0 20px 25px -5px rgb(0 0 0 / 0.10), 0 8px 10px -6px rgb(0 0 0 / 0.10)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'brand': '0 0 0 3px rgb(6 182 212 / 0.35)',
        'none': 'none',
      },

      /* ── Z-Index ─────────────────────────────────────────── */
      zIndex: {
        'dropdown': '1000',
        'sticky':   '1020',
        'fixed':    '1030',
        'modal':    '1050',
        'toast':    '1070',
        'tooltip':  '1080',
      },

      /* ── Animation & Keyframes ───────────────────────────── */
      animation: {
        'fade-in':        'fadeIn 0.6s ease-out both',
        'fade-in-up':     'fadeInUp 0.6s ease-out both',
        'fade-in-left':   'fadeInLeft 0.6s ease-out both',
        'fade-in-right':  'fadeInRight 0.6s ease-out both',
        'scale-in':       'scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
        'slide-up':       'slideUp 0.4s ease-out both',
        'bounce-slow':    'bounce 3s infinite',
        'pulse-slow':     'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'shimmer':        'shimmer 1.8s ease-in-out infinite',
        'gradient':       'gradient 3s ease infinite',
        'float':          'float 4s ease-in-out infinite',
        'spin-slow':      'spin 6s linear infinite',
      },

      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%':   { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%':   { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },

      /* ── Backdrop Blur ───────────────────────────────────── */
      backdropBlur: {
        xs:  '2px',
        sm:  '4px',
        md:  '8px',
        lg:  '16px',
        xl:  '24px',
        '2xl': '40px',
      },

      /* ── Transition Duration & Easing ────────────────────── */
      transitionDuration: {
        '0':   '0ms',
        '75':  '75ms',
        '100': '100ms',
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '300': '300ms',
        '400': '400ms',
        '500': '500ms',
        '700': '700ms',
        '1000':'1000ms',
      },

      transitionTimingFunction: {
        'ease-default': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-in':      'cubic-bezier(0.4, 0, 1, 1)',
        'ease-out':     'cubic-bezier(0, 0, 0.2, 1)',
        'ease-bounce':  'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}