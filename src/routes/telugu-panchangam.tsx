import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/telugu-panchangam')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/telugu-panchangam"!</div>
}
