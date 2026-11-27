import { cn } from '@/lib/utils'

// Wordmark de exemplo da casca (mesmo espaço reservado no menu do protótipo e no header de e-mails).
// Substitua pela marca do protótipo real ao iniciar um projeto a partir do ProtoShell.
export function LogoWordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex h-[30px] w-[190px] shrink-0 items-center overflow-hidden text-lg font-bold tracking-tight text-foreground', className)} role="img" aria-label="ProtoShell">
      Proto<span className="text-primary">Shell</span>
    </span>
  )
}
