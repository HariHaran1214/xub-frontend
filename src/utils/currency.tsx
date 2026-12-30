import React from 'react';

/**
 * Formats an amount in INR with a thin space (`\u2009`) after `₹` so the Rupee glyph
 * never collides with digits across browser/OS font fallbacks.
 */
export function formatInrText(amount?: number | null): string {
    return `₹\u2009${(Number(amount) || 0).toLocaleString('en-IN')}`;
}

export function InrAmount({
    value,
    className = '',
    prefix = '',
}: {
    value?: number | null;
    className?: string;
    prefix?: string;
}) {
    const formatted = (Number(value) || 0).toLocaleString('en-IN');
    return (
        <span className={`inline-flex items-baseline whitespace-nowrap inr-value ${className}`}>
            {prefix && <span>{prefix}</span>}
            <span className="inr-symbol">₹</span>
            <span>{formatted}</span>
        </span>
    );
}

