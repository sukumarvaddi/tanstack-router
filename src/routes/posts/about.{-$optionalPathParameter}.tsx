import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/about/{-$optionalPathParameter}")({
  component: RouteComponent,
});

function RouteComponent() {
  const { optionalPathParameter } = Route.useParams();
  return (
    <div className="overflow-hidden rounded-lg border border-rose-200 bg-rose-50 shadow-sm">
      <header className="border-b border-rose-200 bg-rose-100 px-4 py-3">
        <h2 className="text-lg font-semibold text-rose-900">About (optional param)</h2>
      </header>
      <div className="p-4 text-rose-800">Hello `/posts/about/{optionalPathParameter}`!</div>
    </div>
  );
}
