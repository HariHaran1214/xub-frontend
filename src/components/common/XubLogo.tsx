export default function XubLogo({
    size = 36,
    showText = true,
    className = '',
}: {
    size?: number;
    showText?: boolean;
    className?: string;
}) {
    return (
        <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
            <img
                src="/xub-logo.png"
                alt="XUB Logo"
                width={size}
                height={size}
                className="flex-shrink-0 object-contain"
                style={{ width: size, height: size }}
                draggable={false}
            />
            {showText && (
                <span className="text-[18px] lg:text-[20px] font-bold font-display tracking-tight text-white leading-none">
                    XUB
                </span>
            )}
        </div>
    );
}
