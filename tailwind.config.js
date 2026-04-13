/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'xub-bg': '#0D0D0D',
                'xub-surface': '#1A1A2E',
                'xub-card': '#16213E',
                'xub-border': '#2A2A4A',
                'xub-teal': '#00C9A7',
                'xub-teal-hover': '#00E5BE',
                'xub-teal-dim': 'rgba(0, 201, 167, 0.15)',
                'xub-purple': '#7C3AED',
                'xub-purple-dim': 'rgba(124, 58, 237, 0.15)',
                'xub-amber': '#F59E0B',
                'xub-amber-dim': 'rgba(245, 158, 11, 0.15)',
                'xub-blue': '#3B82F6',
                'xub-blue-dim': 'rgba(59, 130, 246, 0.15)',
                'xub-red': '#EF4444',
                'xub-text': '#E2E8F0',
                'xub-text-muted': '#94A3B8',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
                'glow-teal': 'radial-gradient(circle at 50% 0%, rgba(0, 201, 167, 0.15), transparent 70%)',
                'glow-purple': 'radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.15), transparent 70%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'slide-up': 'slideUp 0.5s ease-out',
                'fade-in': 'fadeIn 0.3s ease-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 10px rgba(0, 201, 167, 0.3)' },
                    '50%': { boxShadow: '0 0 25px rgba(0, 201, 167, 0.6)' },
                },
                slideUp: {
                    from: { transform: 'translateY(20px)', opacity: '0' },
                    to: { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
