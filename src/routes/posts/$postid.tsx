import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/$postid")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();
  console.log("params", params);
  const { postid } = params;
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-200 bg-emerald-50 shadow-sm">
      <header className="border-b border-emerald-200 bg-emerald-100 px-4 py-3">
        <h2 className="text-lg font-semibold text-emerald-900">Post {postid}</h2>
      </header>
      <div className="p-4 text-emerald-800">Hello "/posts/{postid}"!</div>
    </div>
  );
}
