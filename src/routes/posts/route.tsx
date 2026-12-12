import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/posts")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-sky-200 bg-sky-50 shadow-sm">
        <header className="border-b border-sky-200 bg-sky-100 px-6 py-4">
          <h1 className="text-xl font-semibold text-sky-900">This is posts layout file</h1>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
