import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface HashDisplayProps {
  value: string | null | undefined;
  label?: string;
  truncateLength?: number;
  className?: string;
}

export const HashDisplay: React.FC<HashDisplayProps> = ({
  value,
  label,
  truncateLength = 8,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  if (!value) {
    return <span className="text-muted-foreground text-xs">-</span>;
  }

  const copyToClipboard = async (text: string): Promise<boolean> => {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall back below if navigator.clipboard throws (e.g. non-secure context or permissions denied)
      }
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textarea);
      return successful;
    } catch {
      return false;
    }
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copyToClipboard(value);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const truncated =
    value.length > truncateLength * 2 + 3
      ? `${value.slice(0, truncateLength)}...${value.slice(-truncateLength)}`
      : value;

  return (
    <div className={`inline-flex items-center gap-1.5 group font-mono text-xs ${className}`}>
      {label && <span className="text-muted-foreground font-sans text-xs">{label}:</span>}
      <span
        title={value}
        className="bg-muted/70 hover:bg-muted text-foreground px-2 py-0.5 rounded border border-border transition-colors cursor-default select-all"
      >
        {truncated}
      </span>
      <div className="relative inline-flex items-center">
        <button
          type="button"
          onClick={handleCopy}
          title={copied ? 'Copied!' : 'Copy full hash to clipboard'}
          aria-label={copied ? 'Copied' : 'Copy to clipboard'}
          className="p-1 text-muted-foreground hover:text-primary transition-all duration-200 rounded-md hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background active:scale-95 cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-status-verified" />
          ) : (
            <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
          )}
        </button>
        {copied && (
          <span
            role="status"
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 rounded bg-popover px-1.5 py-0.5 text-[10px] font-sans font-semibold text-status-verified shadow-sm border border-border animate-in fade-in zoom-in-95 pointer-events-none whitespace-nowrap z-20"
          >
            Copied!
          </span>
        )}
      </div>
    </div>
  );
};

