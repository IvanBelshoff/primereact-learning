/* eslint-disable react-hooks/set-state-in-effect */
import { createFileRoute } from '@tanstack/react-router'
import { Card } from 'primereact/card';
import { Chart } from 'primereact/chart';
import { Avatar } from 'primereact/avatar';
import { AvatarGroup } from 'primereact/avatargroup';
import { Badge } from 'primereact/badge';
import { useState, useEffect } from 'react';

export const Route = createFileRoute('/_authenticated/')({
    component: RouteComponent,
})

// Dados mockados
const mockData = {
    stats: {
        totalColaboradores: 42,
        totalDepartamentos: 8,
        totalLocalidades: 5,
        novosColaboradores: 3
    },
    departamentos: [
        { nome: 'Administrativo', quantidade: 15, cor: '#3B82F6' },
        { nome: 'Presidência', quantidade: 3, cor: '#EC4899' },
        { nome: 'TI', quantidade: 8, cor: '#10B981' },
        { nome: 'RH', quantidade: 5, cor: '#F59E0B' },
        { nome: 'Financeiro', quantidade: 6, cor: '#8B5CF6' },
        { nome: 'Operações', quantidade: 5, cor: '#EF4444' },
    ],
    colaboradoresRecentes: [
        { nome: 'João Silva', departamento: 'TI', avatar: null },
        { nome: 'Maria Santos', departamento: 'RH', avatar: null },
        { nome: 'Pedro Costa', departamento: 'Administrativo', avatar: null },
        { nome: 'Ana Lima', departamento: 'Financeiro', avatar: null },
    ],
    localidades: [
        { nome: 'Matriz - SP', colaboradores: 20 },
        { nome: 'Filial - RJ', colaboradores: 12 },
        { nome: 'Filial - MG', colaboradores: 8 },
        { nome: 'Remoto', colaboradores: 2 },
    ]
};

function RouteComponent() {
    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});
    const [localidadeChartData, setLocalidadeChartData] = useState({});
    const [localidadeChartOptions, setLocalidadeChartOptions] = useState({});

    useEffect(() => {
        // Configuração do gráfico de departamentos
        const data = {
            labels: mockData.departamentos.map(d => d.nome),
            datasets: [
                {
                    data: mockData.departamentos.map(d => d.quantidade),
                    backgroundColor: mockData.departamentos.map(d => d.cor),
                    borderColor: '#fff',
                    borderWidth: 2
                }
            ]
        };

        const options = {
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            family: "'Inter', sans-serif"
                        }
                    }
                }
            },
            maintainAspectRatio: false
        };

        // Gráfico de localidades (barras)
        const localidadeData = {
            labels: mockData.localidades.map(l => l.nome),
            datasets: [
                {
                    label: 'Colaboradores',
                    data: mockData.localidades.map(l => l.colaboradores),
                    backgroundColor: '#3B82F6',
                    borderRadius: 8,
                }
            ]
        };

        const localidadeOptions = {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 5
                    }
                }
            }
        };

        setChartData(data);
        setChartOptions(options);
        setLocalidadeChartData(localidadeData);
        setLocalidadeChartOptions(localidadeOptions);
    }, []);

    return (
        <div className="p-4 md:p-6 bg-gray-50 dark:bg-gray-900 min-h-full">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Total de Colaboradores</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{mockData.stats.totalColaboradores}</p>
                        </div>
                        <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                            <i className="pi pi-users text-blue-600 dark:text-blue-300 text-2xl"></i>
                        </div>
                    </div>
                </Card>

                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Departamentos</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{mockData.stats.totalDepartamentos}</p>
                        </div>
                        <div className="bg-pink-100 dark:bg-pink-900 p-3 rounded-full">
                            <i className="pi pi-sitemap text-pink-600 dark:text-pink-300 text-2xl"></i>
                        </div>
                    </div>
                </Card>

                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Localidades</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{mockData.stats.totalLocalidades}</p>
                        </div>
                        <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                            <i className="pi pi-map-marker text-green-600 dark:text-green-300 text-2xl"></i>
                        </div>
                    </div>
                </Card>

                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Novos este mês</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{mockData.stats.novosColaboradores}</p>
                        </div>
                        <div className="bg-amber-100 dark:bg-amber-900 p-3 rounded-full">
                            <i className="pi pi-user-plus text-amber-600 dark:text-amber-300 text-2xl"></i>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Gráficos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card title="Colaboradores por Departamento" className="shadow-sm">
                    <div style={{ height: '300px' }}>
                        <Chart type="doughnut" data={chartData} options={chartOptions} />
                    </div>
                </Card>

                <Card title="Distribuição por Localidade" className="shadow-sm">
                    <div style={{ height: '300px' }}>
                        <Chart type="bar" data={localidadeChartData} options={localidadeChartOptions} />
                    </div>
                </Card>
            </div>

            {/* Cards de Departamentos com Colaboradores */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockData.departamentos.slice(0, 4).map((dept, index) => (
                    <Card 
                        key={index}
                        className="shadow-sm hover:shadow-md transition-shadow"
                        style={{ borderLeft: `4px solid ${dept.cor}` }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{dept.nome}</h3>
                            <Badge value={dept.quantidade} severity="info" />
                        </div>
                        
                        <AvatarGroup>
                            {[...Array(Math.min(dept.quantidade, 5))].map((_, i) => (
                                <Avatar
                                    key={i}
                                    label={String.fromCharCode(65 + i)}
                                    shape="circle"
                                    size="normal"
                                    style={{ backgroundColor: dept.cor }}
                                />
                            ))}
                            {dept.quantidade > 5 && (
                                <Avatar
                                    label={`+${dept.quantidade - 5}`}
                                    shape="circle"
                                    size="normal"
                                    style={{ backgroundColor: '#6B7280' }}
                                />
                            )}
                        </AvatarGroup>
                    </Card>
                ))}
            </div>

            {/* Colaboradores Recentes */}
            <Card title="Colaboradores Recentes" className="shadow-sm mt-6">
                <div className="space-y-3">
                    {mockData.colaboradoresRecentes.map((colab, index) => (
                        <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                            <div className="flex items-center gap-3">
                                <Avatar
                                    label={colab.nome.charAt(0)}
                                    shape="circle"
                                    size="large"
                                    className="bg-blue-500"
                                />
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">{colab.nome}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{colab.departamento}</p>
                                </div>
                            </div>
                            <Badge value="Novo" severity="success" />
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    )
}
