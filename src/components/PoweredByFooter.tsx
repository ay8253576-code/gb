const TELEGRAM_CHANNEL_URL = 'https://t.me/GBFreestudy';

export function PoweredByFooter({ className = '' }: { className?: string }) {
  return (
    <div className={`mt-5 flex items-baseline justify-center gap-1.5 text-center select-none ${className}`}>
      <span className="text-xs sm:text-sm font-normal lowercase text-muted-foreground">
        powered by
      </span>
      <a
        href={TELEGRAM_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm sm:text-base font-bold uppercase tracking-wide text-red-600 transition hover:underline hover:opacity-85 dark:text-red-500"
      >
        GB STUDY
      </a>
    </div>
  );
}
