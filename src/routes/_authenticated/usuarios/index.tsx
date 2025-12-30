import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/usuarios/')({
  component: UsuariosComponent,
})

function UsuariosComponent() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-4">Usuários</h1>
      <p>Lista de usuários</p>
    </div>
  )
}
