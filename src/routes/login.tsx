import { createFileRoute, redirect } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { Message } from 'primereact/message'
import { authUtils } from '../shared/utils/auth'
import { useLogin } from '../shared/hooks'
import { extractErrorMessages } from '../shared/utils/errors'
import { ThemeToggle } from '../shared/components/ThemeToggle'


function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState<string[]>([])

    // Hook do TanStack Query para login
    const loginMutation = useLogin()

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setErrors([])

        // Validação básica
        if (!email || !password) {
            setErrors(['Por favor, preencha todos os campos'])
            return
        }

        if (!email.includes('@')) {
            setErrors(['Por favor, insira um e-mail válido'])
            return
        }

        // Executa a mutation
        loginMutation.mutate(
            { email, password },
            {
                onError: (err) => {
                    // Extrai e exibe os erros do backend
                    const errorMessages = extractErrorMessages(err)
                    setErrors(errorMessages)
                    console.error('Login error:', err)
                },
            }
        )
    }

    const handleForgotPassword = () => {
        // Implementar lógica de redefinir senha
        alert('Funcionalidade de redefinir senha em desenvolvimento')
    }

    // Limpa os erros após 4 segundos
    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([])
            }, 4000)

            return () => clearTimeout(timer)
        }
    }, [errors])

    return (
        <div className="min-h-screen flex items-center justify-center bg-bg-primary from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            {/* Theme Toggle - Posição absoluta no canto superior direito */}
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>

            {/* Card de Login */}
            <div className="w-full max-w-md mx-4 bg-white dark:bg-gray-800 shadow-2xl shadow-gray-300/50 dark:shadow-gray-900/50 rounded-2xl p-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 bg-blue-500 dark:bg-blue-600">
                        <i className="pi pi-user text-white text-3xl"></i>
                    </div>
                    <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">
                        Bem-vindo
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Faça login para continuar
                    </p>
                </div>

                {/* Formulário */}
                <form onSubmit={handleLogin} className="space-y-6">
                    {/* Mensagens de erro */}
                    {errors.length > 0 && (
                        <div className="space-y-2">
                            {errors.map((error, index) => (
                                <Message 
                                    key={index}
                                    severity="error" 
                                    text={error}
                                    className="w-full"
                                />
                            ))}
                        </div>
                    )}

                    {/* Campo E-mail */}
                    <div className="space-y-2">
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            E-mail
                        </label>
                        <span className="w-full">
                            <InputText
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="seu@email.com"
                                className="w-full"
                                autoComplete="email"
                            />
                        </span>
                    </div>

                    {/* Campo Senha */}
                    <div className="space-y-2">
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Senha
                        </label>
                        <Password
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Digite sua senha"
                            className="w-full"
                            inputClassName="w-full"
                            toggleMask
                            feedback={false}
                            autoComplete="current-password"
                        />
                    </div>

                    {/* Link Esqueci minha senha */}
                    <div className="flex justify-center">
                        <button
                            type="button"
                            onClick={handleForgotPassword}
                            className="text-sm font-medium transition-colors text-blue-600 hover:text-blue-700"
                        >
                            Esqueceu sua senha?
                        </button>
                    </div>

                    {/* Botão de Login */}
                    <Button
                        type="submit"
                        label={loginMutation.isPending ? 'Entrando...' : 'Entrar'}
                        icon={loginMutation.isPending ? 'pi pi-spin pi-spinner' : 'pi pi-sign-in'}
                        className="w-full justify-center"
                        severity="info"
                        size="large"
                        disabled={loginMutation.isPending}
                    />
                </form>


            </div>
        </div>
    )
}

export const Route = createFileRoute('/login')({
    beforeLoad: () => {
        if (authUtils.isAuthenticated()) {
            throw redirect({ to: '/' })
        }
    },
    component: Login,
})
