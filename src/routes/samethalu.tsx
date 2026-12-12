import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/samethalu')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/samethalu"!</div>
}
