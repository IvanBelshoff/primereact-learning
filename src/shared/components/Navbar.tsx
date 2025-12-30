import { Link, useMatchRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { Avatar } from "primereact/avatar";
import { Skeleton } from "primereact/skeleton";
import { Menubar } from "primereact/menubar";
import { Menu } from "primereact/menu";
import type { MenuItem } from "primereact/menuitem";
import { useCurrentUser } from "../hooks";
import { useAuth } from "../contexts";
import { ThemeToggle } from "./ThemeToggle";


interface NavbarItem extends MenuItem {
    label: string;
    icon: string;
    route: string;
    active?: boolean;
}

interface NavbarProps {
    logout: () => void;
}

export const Navbar = ({ logout }: NavbarProps) => {
    const { userId } = useAuth();
    const { data: user, isLoading } = useCurrentUser(userId);
    const matchRoute = useMatchRoute();
    const menuRef = useRef<Menu>(null);

    const menuItems: MenuItem[] = [
        {
            label: 'Minha Conta',
            icon: 'pi pi-user',
            command: () => {
                console.log('Minha Conta - não implementado');
            }
        },
        {
            label: 'Sobre',
            icon: 'pi pi-info-circle',
            command: () => {
                console.log('Sobre - não implementado');
            }
        },
        {
            separator: true
        },
        {
            label: 'Sair',
            icon: 'pi pi-sign-out',
            command: () => {
                logout();
            }
        }
    ];

    const itemTemplate = (item: MenuItem) => {
        const navItem = item as NavbarItem;
        const isActive = !!matchRoute({ to: navItem.route });

        return (
            <Link
                to={navItem.route}
                className={`flex items-center justify-center p-menuitem-link ${isActive ? 'font-bold text-primary' : ''}`}
            >
                <span className={`${navItem.icon}`} />
                <span className="mx-2">{navItem.label}</span>
            </Link>
        );
    };

    const items: NavbarItem[] = [
        {
            label: 'Início',
            icon: 'pi pi-home',
            route: '/',
            template: itemTemplate
        },
        {
            label: 'Colaboradores',
            icon: 'pi pi-sitemap',
            route: '/colaboradores',
            template: itemTemplate
        },
        {
            label: 'Usuários',
            icon: 'pi pi-users',
            route: '/usuarios',
            template: itemTemplate
        }
    ];

    const start = (
        <img
            alt="logo"
            src="https://primefaces.org/cdn/primereact/images/logo.png"
            className="h-8 md:h-10 w-auto mr-2"
        />
    );

    const end = (
        <div className="flex items-center justify-center gap-2 w-full overflow-hidden">

            <ThemeToggle />

            {isLoading ? (
                <Skeleton shape="circle" size="2.5rem" className="hidden sm:block" />
            ) : (
                <>
                    <Menu className="" model={menuItems} popup ref={menuRef} />
                    <Avatar
                        image={user?.foto?.url}
                        shape="circle"
                        onClick={(e) => menuRef.current?.toggle(e)}
                        className="hidden sm:block cursor-pointer"
                        label={!user?.foto ? `${user?.nome?.charAt(0).toUpperCase()}${user?.sobrenome?.charAt(0).toUpperCase()}` : undefined}
                    />
                </>
            )}
        </div>
    );

    return (
        <div className="flex w-full min-h-9 h-14 bg-gray-100">
            <Menubar
                className="w-full border-none"
                model={items}
                start={start}
                end={end}
            />
        </div>
    )
}
