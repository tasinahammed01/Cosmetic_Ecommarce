export function FullPageLoader() {
  return (
    <div role="status" aria-live="polite" aria-label="Loading Tasnuhaa" className="tasnuhaa-loader grid min-h-[100svh] place-items-center overflow-hidden bg-background px-6 py-[max(2rem,env(safe-area-inset-top))] text-center">
      <div aria-hidden className="tasnuhaa-loader__halo absolute size-[min(72vw,34rem)] rounded-full border border-champagne/15" />
      <div className="relative">
        <p className="tasnuhaa-loader__wordmark font-serif text-[clamp(3.2rem,9vw,6rem)] font-semibold leading-none tracking-[-.045em]">Tasnuhaa</p>
        <p className="tasnuhaa-loader__copy mt-4 text-[.66rem] font-bold uppercase tracking-[.2em] text-muted">A considered beauty edit</p>
        <span className="tasnuhaa-loader__track relative mx-auto mt-8 block h-px w-36 overflow-hidden bg-ink/10 sm:w-44">
          <span className="tasnuhaa-loader__line absolute inset-0 origin-left bg-champagne" />
        </span>
      </div>
      <span className="sr-only">Loading Tasnuhaa</span>
    </div>
  );
}
