import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessLayout")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen bg-zinc-100 p-8">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-teal-200 bg-teal-50 shadow-sm">
        <header className="border-b border-teal-200 bg-teal-100 px-6 py-4">
          <h1 className="text-xl font-semibold text-teal-900">Hello pathless "/_pathlessLayout"!</h1>
        </header>
        <main className="p-6">
          <div className="rounded-lg border border-dashed border-teal-300 p-4">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
