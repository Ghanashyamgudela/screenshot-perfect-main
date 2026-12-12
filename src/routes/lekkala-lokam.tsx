import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/lekkala-lokam')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/lekkala-lokam"!</div>
}
