import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/telugu-aksharamala')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/telugu-aksharamala"!</div>
}
