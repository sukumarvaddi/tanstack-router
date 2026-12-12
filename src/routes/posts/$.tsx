import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/$")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();
  const { _splat } = params;

  return (
    <div className="overflow-hidden rounded-lg border border-violet-200 bg-violet-50 shadow-sm">
      <header className="border-b border-violet-200 bg-violet-100 px-4 py-3">
        <h2 className="text-lg font-semibold text-violet-900">Splat route</h2>
      </header>
      <div className="p-4 text-violet-800">
        This is a splat path and the value of the splat is {_splat} also obtained using params["*"] ({params["*"]}) which
        will be decommissioned in V2
      </div>
    </div>
  );
}
