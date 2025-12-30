import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/colaboradores/')({
  component: colaboradoresComponent,
})

function colaboradoresComponent() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-4">Colaboradores</h1>
      <p>Lista de colaboradores</p>
    </div>
  )
}
