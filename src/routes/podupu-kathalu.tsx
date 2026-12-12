import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/podupu-kathalu')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/podupu-kathalu"!</div>
}
