import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

import UserController from '@/actions/App/Http/Controllers/UserController';
import InputError from '@/components/input-error';
import { useRole } from '@/hooks/use-role';
import { SharedData, type BreadcrumbItem } from '@/types';
import { UserProps } from '@/types/user-type';
import {
    Head,
    InfiniteScroll,
    router,
    useForm,
    usePage,
} from '@inertiajs/react';
import { FormEventHandler, useEffect, useState } from 'react';
import BlotterController from '@/actions/App/Http/Controllers/BlotterController';
import { Input } from '@/components/ui/input';
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Blotters',
        href: '#',
    },
];

export default function Index() {
    const { user } = usePage<SharedData>().props.auth;
    const [isAddNewBlotter, setIsAddNewBlotter] = useState<boolean>(false);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-between gap-2">
                    <div>
                        <SearchInput />
                    </div>
                    <Button
                        disabled={isAddNewBlotter}
                        onClick={() => setIsAddNewBlotter(true)}
                    >
                        Add new blotter
                    </Button>
                </div>
                <div className="relative min-h-[100vh] flex-1  rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    {isAddNewBlotter ? (
                        <BlotterForm setIsAddNewBlotter={setIsAddNewBlotter} form_type='store' />
                    ) : (
                        <BlotterTable />
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

function SearchInput() {
    const { filter } = usePage<SharedData>().props;
    return (<div>
        <Input placeholder="Search blotters..." type='search'
            defaultValue={filter.search}
            onChange={(e) => {
                const searchTerm = e.target.value;
                //debounce the search input by 500ms
                const timeoutId = setTimeout(() => {
                    router.get(BlotterController.index().url, { search: searchTerm }, { preserveState: true, replace: true });
                }, 500);

                return () => clearTimeout(timeoutId);
            }}
        />
    </div>)
}

type BlotterFormType = {
    complainant_name: string;
    respondent_name: string;
    incident_description: string;
    date_reported: string; // YYYY - MM - DD
    status: string;
};

function BlotterForm({
    setIsAddNewBlotter,
    blotter,
}: {
    setIsAddNewBlotter: (value: boolean) => void;
    blotter?: Blotter;
    form_type: 'store' | 'view_only';
}) {
    const { data, setData, post, errors } = useForm<BlotterFormType>({
        complainant_name: blotter?.complainant_name || '',
        respondent_name: blotter?.respondent_name || '',
        incident_description: blotter?.incident_description || '',
        date_reported: blotter?.date_reported || '',
        status: 'pending',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(BlotterController.store().url, {
            onSuccess: () => setIsAddNewBlotter(false),
        });
    };

    return (
        <div className="max-w-3xl p-6 bg-white shadow rounded">
            <h2 className="mb-4 text-lg font-semibold">Create New Blotter</h2>

            <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                {/* Complainant Name */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Complainant Name(s)</label>
                    <textarea
                        value={data.complainant_name}
                        onChange={(e) => setData('complainant_name', e.target.value)}
                        className="w-full rounded-md border p-2"
                        placeholder="Enter one or more complainant names"
                    />
                    <InputError message={errors.complainant_name} />
                </div>

                {/* Respondent Name */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Respondent Name(s)</label>
                    <textarea
                        value={data.respondent_name}
                        onChange={(e) => setData('respondent_name', e.target.value)}
                        className="w-full rounded-md border p-2"
                        placeholder="Enter one or more respondent names"
                    />
                    <InputError message={errors.respondent_name} />
                </div>

                {/* Incident Description */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Incident Description</label>
                    <textarea

                        value={data.incident_description}
                        onChange={(e) => setData('incident_description', e.target.value)}
                        className="w-full rounded-md border p-2"
                        placeholder="Describe the incident"
                    />
                    <InputError message={errors.incident_description} />
                </div>

                {/* Incident Date */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Incident Date</label>
                    <input
                        type="date"
                        value={data.date_reported}
                        onChange={(e) => setData('date_reported', e.target.value)}
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.date_reported} />
                </div>

            

                {/* Buttons */}
                <div className="flex gap-2 md:col-span-2">
                    <Button type="submit">Save Blotter</Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={() => setIsAddNewBlotter(false)}
                    >
                        Cancel
                    </Button>
                </div>
            </form >
        </div >
    );
}



type Blotter = {
    id: number;
    complainant_name: string;
    respondent_name: string;
    incident_description: string;
    date_reported: string;
    status: string;
    why_rejected?: string | null; // ✅ ADD THIS
};


type BlotterProps = {
    blotters: {
        data: Blotter[];
    };
};

export function BlotterTable() {
    const { blotters } = usePage<BlotterProps>().props;
    const { adminRole, superAdminRole } = useRole();

    const [selectedBlotter, setSelectedBlotter] = useState<Blotter | null>(null);
    const [activeRowId, setActiveRowId] = useState<number | null>(null);

    const canUpdateStatus = adminRole || superAdminRole;

    // lock body scroll when modal is open
    useEffect(() => {
        if (selectedBlotter) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [selectedBlotter]);

    return (
        <div className="h-full bg-white p-6 shadow rounded">
            <h2 className="mb-4 text-lg font-semibold">
                Barangay Blotter Records
            </h2>

            <InfiniteScroll data="blotters">
                <table className="w-full border-collapse rounded-md border">
                    <thead className="bg-muted">
                        <tr>
                            <th className="border p-2 text-left">Blotter ID</th>
                            <th className="border p-2 text-left">Complainant(s)</th>
                            <th className="border p-2 text-left">Respondent(s)</th>
                            <th className="border p-2 text-left">Incident Date</th>
                            <th className="border p-2 text-left">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {blotters.data.map((blotter) => {
                            const isActive = activeRowId === blotter.id;

                            return (
                                <tr
                                    key={blotter.id}
                                    onClick={() => setSelectedBlotter(blotter)}
                                    className={`cursor-pointer
                                        ${isActive
                                            ? 'bg-muted/40'
                                            : 'hover:bg-muted/50'
                                        }
                                    `}
                                >
                                    <td className="border p-2">{blotter.id}</td>

                                    <td className="border p-2 whitespace-pre-line">
                                        {blotter.complainant_name}
                                    </td>

                                    <td className="border p-2 whitespace-pre-line">
                                        {blotter.respondent_name}
                                    </td>

                                    <td className="border p-2">
                                        {blotter.date_reported}
                                    </td>

                                    {/* STATUS CELL */}
                                    <td
                                        className="relative border p-2"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveRowId(isActive ? null : blotter.id);
                                        }}
                                    >
                                        <span
                                            className={`rounded px-2 py-1 text-xs font-medium capitalize
                                                ${blotter.status === 'pending'
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-green-100 text-green-800'
                                                }
                                            `}
                                        >
                                            {blotter.status}
                                        </span>

                                        {isActive && canUpdateStatus && blotter.status === 'pending' && (
                                            <div className="absolute right-0 z-20 mt-2 w-36 rounded-md border bg-white shadow-lg">
                                                <button
                                                    className="block w-full px-3 py-2 text-left text-sm hover:bg-muted"
                                                    onClick={() => {
                                                        router.post(
                                                            BlotterController.updateStatus(blotter.id).url,
                                                            { status: 'pending' },
                                                            { preserveScroll: true },
                                                        );
                                                        setActiveRowId(null);
                                                    }}
                                                >
                                                    Pending
                                                </button>

                                                <button
                                                    className="block w-full px-3 py-2 text-left text-sm hover:bg-muted"
                                                    onClick={() => {
                                                        router.post(
                                                            BlotterController.updateStatus(blotter.id).url,
                                                            { status: 'settled' },
                                                            { preserveScroll: true },
                                                        );
                                                        setActiveRowId(null);
                                                    }}
                                                >
                                                    Settled
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </InfiniteScroll>

            {/* MODAL */}
            {selectedBlotter && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-xl bg-white shadow-xl animate-in fade-in zoom-in">

                        {/* HEADER */}
                        <div className="flex items-center justify-between border-b px-6 py-4">
                            <h3 className="text-lg font-semibold">
                                Blotter Record #{selectedBlotter.id}
                            </h3>
                            <button
                                onClick={() => setSelectedBlotter(null)}
                                className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted"
                            >
                                ✕
                            </button>
                        </div>

                        {/* CONTENT (SCROLLABLE) */}
                        <div className="flex-1 overflow-y-auto space-y-4 px-6 py-5">
                            <InfoRow
                                label="Complainant(s)"
                                value={selectedBlotter.complainant_name}
                            />

                            <InfoRow
                                label="Respondent(s)"
                                value={selectedBlotter.respondent_name}
                            />

                            <InfoRow
                                label="Incident Date"
                                value={selectedBlotter.date_reported}
                            />

                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Incident Description
                                </p>
                                <div className="mt-2 rounded-lg min-h-[200px] bg-muted/40 p-5 text-base leading-relaxed">
                                    {selectedBlotter.incident_description}
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-muted-foreground">
                                    Status:
                                </span>
                                <span
                                    className={`rounded px-3 py-1 text-xs font-semibold capitalize
                                        ${selectedBlotter.status === 'pending'
                                            ? 'bg-yellow-100 text-yellow-800'
                                            : 'bg-green-100 text-green-800'
                                        }
                                    `}
                                >
                                    {selectedBlotter.status}
                                </span>
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div className="flex justify-end border-t px-6 py-4">
                            <Button
                                variant="secondary"
                                onClick={() => setSelectedBlotter(null)}
                            >
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function InfoRow({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-sm font-medium text-muted-foreground">
                {label}
            </p>
            <p className="mt-1 whitespace-pre-line rounded-md bg-muted/40 p-3 text-sm">
                {value}
            </p>
        </div>
    );
}

