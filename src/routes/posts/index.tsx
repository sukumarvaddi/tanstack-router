import { createFileRoute, Link } from "@tanstack/react-router";
import { Welcome } from "./-welcome";

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Welcome />
      <div className="overflow-hidden rounded-lg border border-amber-200 bg-amber-50 shadow-sm">
        <header className="border-b border-amber-200 bg-amber-100 px-4 py-3">
          <h2 className="text-lg font-semibold text-amber-900">Posts</h2>
        </header>
        <div className="p-4 text-amber-800">
          Hello "/posts/"!. Now you can navigate to <Link to="/posts/123">Navigate to post id 123</Link>
        </div>
      </div>
    </>
  );
}
