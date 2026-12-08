export default function XubLogo({ size = 36, showText = true }: { size?: number; showText?: boolean }) {
    return (
        <div className="inline-flex items-center gap-2.5 select-none">
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="XUB Logo"
                className="flex-shrink-0"
            >
                <circle cx="50" cy="50" r="48" fill="#000000" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
                <g transform="rotate(45 50 50)">
                    <rect x="40" y="16" width="20" height="68" rx="10" stroke="#FFFFFF" strokeWidth="3.2" fill="none" />
                </g>
                <g transform="rotate(-45 50 50)">
                    <rect x="40" y="16" width="20" height="68" rx="10" stroke="#FFFFFF" strokeWidth="3.2" fill="none" />
                </g>
            </svg>
            {showText && (
                <span className="text-xl font-bold font-display tracking-tight text-white">
                    XUB
                </span>
            )}
        </div>
    );
}

