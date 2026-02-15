import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';

export function useRole() {
    const { user } = usePage<SharedData>().props.auth;
    const adminRole = user.role === 'admin';
    const superAdminRole = user.role === 'super_admin';
    const userRole = user.role === 'user';
    const bothRole = adminRole || userRole || superAdminRole;
    const isAdminOrSuperAdmin = adminRole || superAdminRole;
    return { adminRole, superAdminRole, userRole, bothRole, isAdminOrSuperAdmin };
}
