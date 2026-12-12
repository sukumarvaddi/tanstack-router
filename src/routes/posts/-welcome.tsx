// The "-" prefix tells TanStack Router to ignore this file, so it is a plain
// component colocated with the posts routes, not a route of its own.

export function Welcome() {
  return (
    <section className="group relative mb-6 overflow-hidden rounded-2xl bg-linear-to-r from-sky-500 via-indigo-500 to-fuchsia-500 bg-size-[200%_200%] p-px shadow-lg animate-gradient-x motion-reduce:animate-none">
      <div className="relative overflow-hidden rounded-[15px] bg-white/95 px-8 py-10 backdrop-blur">
        {/* Soft floating color blobs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-sky-300/40 blur-3xl animate-float motion-reduce:animate-none"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -bottom-20 h-56 w-56 rounded-full bg-fuchsia-300/40 blur-3xl animate-float [animation-delay:-3s] motion-reduce:animate-none"
        />

        <div className="relative">
          <p className="text-sm font-medium tracking-widest text-indigo-500 uppercase animate-fade-in-up">
            Posts
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl animate-fade-in-up [animation-delay:120ms]">
            <span className="bg-linear-to-r from-sky-600 via-indigo-600 to-fuchsia-600 bg-size-[200%_auto] bg-clip-text text-transparent animate-gradient-x motion-reduce:animate-none">
              Welcome to Posts
            </span>{" "}
            <span className="inline-block origin-[70%_70%] animate-wave motion-reduce:animate-none">👋</span>
          </h1>

          <p className="mt-4 max-w-xl text-lg text-slate-600 animate-fade-in-up [animation-delay:240ms]">
            Browse the latest posts, open one to read it, or start writing your own.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 animate-fade-in-up [animation-delay:360ms]">
            <span className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-500 hover:shadow-lg">
              Explore posts
            </span>
            <span className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600">
              Write a post
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
