export default function Loading() {
  return (
    <div
      role="status"
      className="grid min-h-svh place-items-center px-6 text-muted-foreground"
    >
      <p className="inline-flex items-center gap-3 font-medium">
        <span aria-hidden="true" className="relative flex size-2.5">
          <span className="absolute inline-flex size-full rounded-full bg-primary/60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
        </span>
        Loading dashboard…
      </p>
    </div>
  );
}
