export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-1 items-center justify-center" role="status" aria-label="Loading">
      <div className="size-10 animate-spin rounded-full border-4 border-brand-gold/30 border-t-brand-burgundy" />
    </div>
  );
}
