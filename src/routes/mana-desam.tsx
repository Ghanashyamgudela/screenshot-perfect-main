import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mana-desam')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/mana-desam"!</div>
}
