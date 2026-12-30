/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'xub-bg': '#000000',
                'xub-surface': '#071010',
                'xub-card': '#0B1616',
                'xub-border': 'rgba(255, 255, 255, 0.12)',
                'xub-teal': '#00DFB7',
                'xub-teal-hover': '#00C4A1',
                'xub-teal-dim': 'rgba(0, 223, 183, 0.12)',
                'xub-purple': '#00DFB7',
                'xub-purple-dim': 'rgba(0, 223, 183, 0.10)',
                'xub-amber': '#F59E0B',
                'xub-amber-dim': 'rgba(245, 158, 11, 0.14)',
                'xub-blue': '#00DFB7',
                'xub-blue-dim': 'rgba(0, 223, 183, 0.10)',
                'xub-red': '#EF4444',
                'xub-text': '#FFFFFF',
                'xub-text-muted': '#A3B1B0',
            },
            fontFamily: {
                sans: ['Poppins', '"Noto Sans"', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Poppins', '"Noto Sans"', 'system-ui', '-apple-system', 'sans-serif'],
            },
            backgroundImage: {
                'hero-teal': 'radial-gradient(ellipse 65% 42% at 50% 0%, rgba(0, 159, 130, 0.22), transparent 72%)',
                'glow-teal': 'radial-gradient(ellipse 55% 40% at 50% 50%, rgba(0, 159, 130, 0.16), transparent 72%)',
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
