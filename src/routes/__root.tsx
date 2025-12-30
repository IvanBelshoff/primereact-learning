import { createRootRoute, Outlet, redirect, useNavigate } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { authUtils } from '../shared/utils'
import { useAuth } from '../shared/contexts'
import { Navbar } from '../shared/components'

const RootLayout = () => {
    const navigate = useNavigate()
    const { setAuthenticated, setUserId } = useAuth()

    const handleLogout = () => {
        authUtils.logout()
        setAuthenticated(false)
        setUserId(null)
        navigate({ to: '/login' })
    }

    return (
        <main className="flex flex-col h-screen w-full overflow-hidden">
            <Navbar logout={handleLogout} />
            <div className="flex-1 overflow-y-auto">
                <Outlet />
            </div>
            <TanStackRouterDevtools />
        </main>
    )
}

export const Route = createRootRoute({
    beforeLoad: () => {
        if (!authUtils.isAuthenticated()) {
            throw redirect({ to: '/login' })
        }
    },
    component: RootLayout,
})
