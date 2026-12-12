import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts_/$postId/edit")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();

  return <div>Here posts is in the path, the postId can be accessed using {params.postId} </div>;
}
