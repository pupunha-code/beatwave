export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] px-8 py-10 flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--border-subtle)] border-t-[var(--accent-blue)]"></div>
        <p className="text-[var(--text-secondary)] font-semibold">Carregando álbum...</p>
      </div>
    </div>
  )
}
