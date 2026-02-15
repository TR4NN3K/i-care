import { FormEventHandler, useState } from 'react';
import { Head, InfiniteScroll, router, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { useRole } from '@/hooks/use-role';
import { SharedData, type BreadcrumbItem } from '@/types';
import CertificateController from '@/actions/App/Http/Controllers/CertificateController';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import InputError from '@/components/input-error';
import PrintController from '@/actions/App/Http/Controllers/PrintController';
import { Input } from '@/components/ui/input';

// Breadcrumbs
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Certificates', href: '#' },
];

// Type definitions
type Certificate = {
    id: number;
    name: string;
    certificate_type: 'indigency' | 'barangay_clearance' | 'first_time_job_seeker';
    certificate_type_for_print: 'indigency' | 'barangay_clearance' | 'first_time_job_seeker';
    issued_on: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
};

type CertificateProps = {
    certificates: { data: Certificate[] };
    total_certificates: number;
    approved_certificates: number;
    rejected_certificates: number;
    pending_certificates: number;
    certificate_types: Certificate['certificate_type'][];

};

// Main Page
export default function Index() {
    const { user } = usePage<SharedData>().props.auth;
    const { total_certificates, approved_certificates, rejected_certificates, pending_certificates } = usePage<CertificateProps>().props;
    const { isAdminOrSuperAdmin, userRole } = useRole();


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Certificates" />

            <div className="flex flex-col gap-6 p-6">
                {/* Summary Cards Placeholder */}

                {userRole && <div>
                    <RequestCertificateDialog />
                </div>}

                {isAdminOrSuperAdmin &&
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 p-4 shadow-lg text-white">
                            <h3 className="text-lg font-semibold">Total Certificates</h3>
                            <p className="text-2xl mt-2">{total_certificates}</p>
                        </div>
                        <div className="rounded-xl bg-gradient-to-r from-green-400 to-teal-500 p-4 shadow-lg text-white">
                            <h3 className="text-lg font-semibold">Approved</h3>
                            <p className="text-2xl mt-2">{approved_certificates}</p>
                        </div>
                        <div className="rounded-xl bg-gradient-to-r from-red-400 to-orange-500 p-4 shadow-lg text-white">
                            <h3 className="text-lg font-semibold">Pending</h3>
                            <p className="text-2xl mt-2">{pending_certificates}</p>
                        </div>
                        <div className="rounded-xl bg-gradient-to-r from-red-400 to-pink-500 p-4 shadow-lg text-white">
                            <h3 className="text-lg font-semibold">Rejected</h3>
                            <p className="text-2xl mt-2">{rejected_certificates}</p>
                        </div>
                    </div>

                }

                {/* Certificates Table */}
                <div className="rounded-xl bg-white shadow-md overflow-hidden dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    <div className='max-w-md mt-5 ml-5'>
                        <SearchInput />
                    </div>
                    <CertificateTable />
                </div>
            </div>
        </AppLayout>
    );
}

// Certificate Table Component
function CertificateTable() {
    const { certificates } = usePage<CertificateProps>().props;
    const { adminRole, superAdminRole, isAdminOrSuperAdmin, userRole } = useRole();
    const [activeRowId, setActiveRowId] = useState<number | null>(null);

    const canUpdateStatus = adminRole || superAdminRole;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            default:
                return '';
        }
    };

    return (
        <div className="p-6">
            <h2 className="mb-6 text-xl font-bold text-gray-700 dark:text-gray-200">Certificates</h2>
            <div className="overflow-x-auto">
                <InfiniteScroll data="certificates">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 dark:bg-gray-700">
                                <th className="p-3 rounded-tl-lg">ID</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Type</th>
                                <th className="p-3">Issued On</th>
                                <th className="p-3 text-nowrap">If rejected(reason)</th>
                                <th className="p-3">Status</th>
                                {canUpdateStatus && <th className="p-3 rounded-tr-lg">Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {certificates.data.map((certificate) => {
                                const isActive = activeRowId === certificate.id;

                                return (
                                    <tr
                                        key={certificate.id}
                                        className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        <td className="p-3">{certificate.id}</td>
                                        <td className="p-3 font-medium">{certificate.name}</td>
                                        <td className="p-3">{certificate.certificate_type}</td>
                                        <td className="p-3 uppercase">{certificate.issued_on}</td>
                                        <td className="p-3 relative group max-w-[200px]">
                                            {/* Truncated Text */}
                                            <span className="text-xs line-clamp-1 cursor-pointer">
                                                {certificate.reason || '-'}
                                            </span>

                                            {/* Hover Popup */}
                                            {certificate.reason && (
                                                <div className="
            absolute left-1/2 -translate-x-1/2 top-full mt-2
            hidden group-hover:block
            w-80 max-w-md
            p-4 text-sm leading-relaxed
            bg-gray-900 text-white
            rounded-xl shadow-2xl
            z-50
        ">
                                                    {certificate.reason}
                                                </div>
                                            )}
                                        </td>

                                        <td className="p-3">
                                            <span
                                                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                                                    certificate.status
                                                )}`}
                                            >
                                                {certificate.status}
                                            </span>
                                        </td>

                                        <td className="p-3 relative flex gap-2 flex">

                                            {(canUpdateStatus) && (

                                                <div>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            setActiveRowId(isActive ? null : certificate.id)
                                                        }
                                                    >
                                                        Update
                                                    </Button>

                                                    {(isActive && certificate.status) && (
                                                        <div className="absolute right-0 mt-2 w-36 rounded-md border bg-white shadow-lg dark:bg-gray-800 dark:border-gray-600 z-20">
                                                            <button
                                                                className="block w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                                                                onClick={() => {
                                                                    router.post(
                                                                        CertificateController.updateStatus(
                                                                            certificate.id
                                                                        ).url,
                                                                        { status: 'approved' },
                                                                        {
                                                                            preserveScroll: true,
                                                                            preserveState: false,
                                                                        }
                                                                    );
                                                                    setActiveRowId(null);
                                                                }}
                                                            >
                                                                Approve
                                                            </button>

                                                            <RejectDialog certificate={certificate} />
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                                {(certificate.status === 'approved') && < Button size="sm"

                                                onClick={() => {
                                                    if (certificate.certificate_type_for_print === 'indigency') {
                                                        window.open(PrintController.indigency().url, '_blank');
                                                    } else if (certificate.certificate_type_for_print === 'barangay_clearance') {
                                                        window.open(PrintController.barangayClearance().url, '_blank');
                                                    } else if (certificate.certificate_type_for_print === 'first_time_job_seeker') {
                                                        window.open(PrintController.firstTimeJobSeeker().url, '_blank');
                                                    }
                                                }}
                                            >
                                                {userRole && 'Print'}
                                                {isAdminOrSuperAdmin && 'Print'}
                                            </Button>}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </InfiniteScroll>
            </div>
        </div >
    );
}

function SearchInput() {
    const { filter } = usePage<SharedData>().props;
    return (<div>
        <Input placeholder="Search name..." type='search'
            defaultValue={filter.search}
            onChange={(e) => {
                const searchTerm = e.target.value;
                //debounce the search input by 500ms
                const timeoutId = setTimeout(() => {
                    router.get(CertificateController.index().url, { search: searchTerm }, { preserveState: true, replace: true });
                }, 500);

                return () => clearTimeout(timeoutId);
            }}
        />
    </div>)
}

function RequestCertificateDialog() {
    const { certificate_types } = usePage<CertificateProps>().props;
    const { data, setData, errors } = useForm({
        certificate_type: '',
    });

    return (
        <Dialog>
            <form >
                <DialogTrigger asChild>
                    <Button>
                        Request Certificate
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Request Certificate</DialogTitle>
                        <DialogDescription>

                        </DialogDescription>
                    </DialogHeader>
                    <div>
                        <Select value={data.certificate_type} onValueChange={(value) => setData('certificate_type', value)}>
                            <SelectTrigger className="w-full ">
                                <SelectValue placeholder="Select a certificate type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Certificates</SelectLabel>
                                    {certificate_types.map((type, index) => (
                                        <SelectItem key={`${type}_${index}`} value={type}>{type.replaceAll('_', ' ').toUpperCase()}</SelectItem>
                                    ))}

                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.certificate_type} />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={() => {
                            router.post(CertificateController.store().url, data, {
                                preserveScroll: true,
                                preserveState: false,
                            });
                        }} >Submit Request</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
function RejectDialog({ certificate }: { certificate: Certificate }) {

    const { data, setData, errors } = useForm({
        reason: certificate.reason ?? '',
    });

    return (
        <Dialog>
            <form >
                <DialogTrigger asChild>
                    <button
                        className="block w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"

                    >
                        Reject
                    </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Reject Certificate</DialogTitle>
                        <DialogDescription>

                        </DialogDescription>
                    </DialogHeader>
                    {/* Incident Description */}
                    <div className="md:col-span-2">
                        <label className="text-sm font-medium">Reason</label>
                        <textarea

                            value={data.reason}
                            onChange={(e) => setData('reason', e.target.value)}
                            className="w-full rounded-md border p-2"
                            placeholder="Describe the reason."
                        />
                        <InputError message={errors.reason} />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button variant={'destructive'} onClick={() => {
                            router.post(CertificateController.reject({ certificate: certificate.id }).url, data, {
                                preserveScroll: true,
                                preserveState: false,
                            });
                        }}  >Reject</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
function ViewDialog({ certificate, open }: { certificate: Certificate, open: boolean }) {
    const [openDialog, setOpenDialog] = useState(open ?? false);
    return (
        <Dialog open={openDialog}>

            <DialogTrigger >

            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>Reason</DialogTitle>
                    <DialogDescription>

                    </DialogDescription>
                </DialogHeader>
                {/* Incident Description */}

                <div>
                    {certificate.reason}
                </div>

            </DialogContent>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>

            </DialogFooter>
        </Dialog>
    )
}
