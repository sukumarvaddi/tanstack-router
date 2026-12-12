import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessLayout/aboutme")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="overflow-hidden rounded-lg border border-orange-200 bg-orange-50 shadow-sm">
      <header className="border-b border-orange-200 bg-orange-100 px-4 py-3">
        <h2 className="text-lg font-semibold text-orange-900">About me</h2>
      </header>
      <div className="p-4 text-orange-800">
        I will navigate to this only if the URL is "http://localhost:3000/aboutme"
      </div>
    </div>
  );
}
