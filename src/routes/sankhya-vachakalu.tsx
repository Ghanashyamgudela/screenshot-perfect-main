import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/sankhya-vachakalu')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/sankhya-vachakalu"!</div>
}
