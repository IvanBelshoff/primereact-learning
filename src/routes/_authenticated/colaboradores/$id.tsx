import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/colaboradores/$id')({
  component: ColaboradorDetailComponent,
})

function ColaboradorDetailComponent() {
  const { id } = Route.useParams()

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-4">Detalhes do Colaborador</h1>
      <p>ID: {id}</p>
    </div>
  )
}
