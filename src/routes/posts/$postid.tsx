import { createFileRoute, Link, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/$postid")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();

  const { postid } = params;
  if (!/^\d+$/.test(postid)) {
    return <Navigate to="/posts" replace />; // not a numeric id: go back to the list
  }
  const navigate = Route.useNavigate();
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-200 bg-emerald-50 shadow-sm">
      <header className="border-b border-emerald-200 bg-emerald-100 px-4 py-3">
        <h2 className="text-lg font-semibold text-emerald-900">Post {postid}</h2>
      </header>
      <div className="p-4 text-emerald-800">Hello "/posts/{postid}"!</div>
      <div className="p-4 text-emerald-800">
        <Link to="mysplatRoute" className="text-emerald-600 hover:text-emerald-800 underline">
          My splat route
        </Link>
        <button
          onClick={() => {
            navigate({ to: "mysplatRoute" });
          }}
          className="ml-4 rounded bg-emerald-600 px-2 py-1 text-white hover:bg-emerald-800"
        >
          Navigate to My splat route
        </button>
      </div>
    </div>
  );
}
