/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'xub-bg': '#0A0F0F',
                'xub-surface': '#0D1117',
                'xub-card': '#12191D',
                'xub-border': 'rgba(255, 255, 255, 0.10)',
                'xub-teal': '#00C2A8',
                'xub-teal-hover': '#00BFA5',
                'xub-teal-dim': 'rgba(0, 194, 168, 0.14)',
                'xub-purple': '#00C2A8',
                'xub-purple-dim': 'rgba(0, 194, 168, 0.12)',
                'xub-amber': '#F59E0B',
                'xub-amber-dim': 'rgba(245, 158, 11, 0.14)',
                'xub-blue': '#00C2A8',
                'xub-blue-dim': 'rgba(0, 194, 168, 0.12)',
                'xub-red': '#EF4444',
                'xub-text': '#FFFFFF',
                'xub-text-muted': '#A0AEC0',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['"SF Pro Display"', '-apple-system', 'BlinkMacSystemFont', 'Inter', 'Helvetica', 'sans-serif'],
            },
            backgroundImage: {
                'hero-teal': 'radial-gradient(ellipse at 70% 35%, rgba(0, 194, 168, 0.28), rgba(0, 194, 168, 0.06) 45%, transparent 72%)',
                'glow-teal': 'radial-gradient(circle at 50% 0%, rgba(0, 194, 168, 0.16), transparent 68%)',
            },
            animation: {
                'fade-in': 'fadeIn 0.25s ease-out',
                'slide-up': 'slideUp 0.4s ease-out',
            },
            keyframes: {
                slideUp: {
                    from: { transform: 'translateY(16px)', opacity: '0' },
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
};
