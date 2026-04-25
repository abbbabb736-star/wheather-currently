export default function Loading() {
  return (
    <div className="animated-bg relative min-h-screen overflow-hidden p-6 text-white">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-violet-400/30 blur-3xl" />

      <main className="relative mx-auto flex w-full max-w-5xl flex-col gap-6">
        <header className="animate-fade-up rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl">
          <div className="loading-line h-4 w-40 rounded-full" />
          <div className="loading-line mt-3 h-10 w-96 max-w-full rounded-full" />
          <div className="loading-line mt-3 h-4 w-[30rem] max-w-full rounded-full" />
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="glass-card animate-fade-up-delayed rounded-3xl p-6">
            <div className="mb-4 border-b border-white/20 pb-3">
              <div className="loading-line h-6 w-28 rounded-full" />
            </div>
            <div className="space-y-3">
              <div className="loading-line h-8 w-44 rounded-full" />
              <div className="loading-line h-14 w-40 rounded-full" />
              <div className="loading-line h-5 w-56 rounded-full" />
              <div className="grid grid-cols-2 gap-3">
                <div className="loading-line h-16 rounded-2xl" />
                <div className="loading-line h-16 rounded-2xl" />
              </div>
            </div>
          </section>

          <section className="glass-card animate-fade-up-late rounded-3xl p-6">
            <div className="mb-4 border-b border-white/20 pb-3">
              <div className="loading-line h-6 w-36 rounded-full" />
            </div>
            <div className="space-y-3">
              <div className="loading-line h-5 w-56 rounded-full" />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="loading-line h-20 rounded-2xl" />
                <div className="loading-line h-20 rounded-2xl" />
                <div className="loading-line h-20 rounded-2xl" />
                <div className="loading-line h-20 rounded-2xl" />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
