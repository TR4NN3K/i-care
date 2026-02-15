import UserController from '@/actions/App/Http/Controllers/UserController';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useRole } from '@/hooks/use-role';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Book, LayoutGrid, Paperclip, User2 } from 'lucide-react';
import AppLogo from './app-logo';
import BlotterController from '@/actions/App/Http/Controllers/BlotterController';
import { Certificate } from 'crypto';
import CertificateController from '@/actions/App/Http/Controllers/CertificateController';

export function AppSidebar() {
    const { adminRole, userRole, superAdminRole, bothRole } = useRole();
    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
            isShow: bothRole,
        },
        {
            title: 'User',
            href: UserController.index(),
            icon: User2,
            isShow: adminRole || superAdminRole,
        },
        {
            title: 'Blotters',
            href: BlotterController.index(),
            icon: Book,
            isShow: adminRole || superAdminRole,
        },
        {
            title: 'Certificates',
            href: CertificateController.index(),
            icon: Paperclip,
            isShow: bothRole,
        },
    ];

    // const footerNavItems: NavItem[] = [
    //     {
    //         title: 'Repository',
    //         href: 'https://github.com/laravel/react-starter-kit',
    //         icon: Folder,
    //         isShow: true,
    //     },
    //     {
    //         title: 'Documentation',
    //         href: 'https://laravel.com/docs/starter-kits#react',
    //         icon: BookOpen,
    //         isShow: true,
    //     },
    // ];
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                {/* <NavFooter items={footerNavItems} className="mt-auto" /> */}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
