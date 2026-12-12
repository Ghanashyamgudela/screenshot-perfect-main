import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/slokas')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/slokas"!</div>
}
