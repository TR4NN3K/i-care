import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard().url },
];

export default function Dashboard() {
    const {
        total_residents,
        total_male_residents,
        total_female_residents,
        total_senior_citizens,
        total_single_residents,
        total_married_residents,
        total_blotters,
    } = usePage<any>().props.data;

    const stats = [
        { title: 'Total Residents', value: total_residents, color: 'bg-cyan-500' },
        { title: 'Male Residents', value: total_male_residents, color: 'bg-indigo-500' },
        { title: 'Female Residents', value: total_female_residents, color: 'bg-pink-500' },
        { title: 'Senior Citizens', value: total_senior_citizens, color: 'bg-green-500' },
        { title: 'Single Residents', value: total_single_residents, color: 'bg-yellow-400' },
        { title: 'Married Residents', value: total_married_residents, color: 'bg-orange-500' },
        { title: 'Total Blotters', value: total_blotters, color: 'bg-red-500' },
    ];

    const officials = [
        { name: 'Juan Dela Cruz', position: 'Barangay Captain', color: 'bg-blue-500' },
        { name: 'Maria Santos', position: 'Kagawad', color: 'bg-purple-500' },
        { name: 'Pedro Reyes', position: 'Kagawad', color: 'bg-teal-500' },
        { name: 'Ana Lim', position: 'Secretary', color: 'bg-green-500' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4">
                {/* LEFT: STATS */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.title}
                            className={`p-5 rounded-xl text-white shadow ${stat.color}`}
                        >
                            {/* Stat Title */}
                            <h3 className="text-sm font-medium">{stat.title}</h3>

                            {/* Stat Value */}
                            <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* RIGHT: OFFICIALS */}
                <div className="rounded-xl shadow p-5 bg-gray-50">
                    <h2 className="text-lg font-semibold mb-1">Barangay Officials</h2>
                    <p className="text-xs text-gray-500 mb-4">Current Barangay Administration</p>

                    <div className="space-y-3">
                        {officials.map((official) => (
                            <div
                                key={official.name}
                                className="flex items-center gap-4 p-3 rounded-lg bg-white shadow"
                            >
                                {/* Avatar */}
                                <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-semibold ${official.color}`}>
                                    {official.name
                                        .split(' ')
                                        .map((n) => n[0])
                                        .slice(0, 2)
                                        .join('')}
                                </div>

                                {/* Info */}
                                <div className="flex-1">
                                    <p className="font-medium">{official.name}</p>
                                    <p className="text-xs text-gray-500">{official.position}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
