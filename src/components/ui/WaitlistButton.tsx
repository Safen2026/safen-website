import { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { getSafeHref } from '../../utils/security';

interface WaitlistButtonProps {
  label?: string;
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const WaitlistButton = memo(function WaitlistButton({
  label = 'Join the Waitlist',
  href = siteConfig.waitlistUrl,
  size = 'md',
  className = '',
}: WaitlistButtonProps) {
  const safeHref = getSafeHref(href, siteConfig.waitlistUrl);
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs sm:text-sm',
    md: 'px-6 py-3.5 text-sm sm:text-base',
    lg: 'px-7 py-4 text-base',
  }[size];

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-white font-semibold text-safen-forestDeep shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-safen-mintSoft hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 ${sizeClasses} ${className}`}
    >
      <span>{label}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );
});
