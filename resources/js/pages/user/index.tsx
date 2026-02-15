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
import { FormEventHandler, useState } from 'react';
import { Input } from '@/components/ui/input';
import BlotterController from '@/actions/App/Http/Controllers/BlotterController';
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User',
        href: '#',
    },
];

export default function Index() {
    const { user } = usePage<SharedData>().props.auth;
    const [isAddNewAccount, setIsAddNewAccount] = useState<boolean>(false);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">

                </div>

                <div className="flex justify-between gap-2">
                    <div>
                        <SearchInput />
                    </div>
                    <Button
                        disabled={isAddNewAccount}
                        onClick={() => setIsAddNewAccount(true)}
                    >
                        Add new account
                    </Button>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    {isAddNewAccount ? (
                        <AccountForm setIsAddNewAccount={setIsAddNewAccount} />
                    ) : (
                        <UserTable />
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
function SearchInput() {
    const { filter } = usePage<SharedData>().props;
    return (<div>
        <Input placeholder="Search users..." type='search'
            defaultValue={filter.search}
            onChange={(e) => {
                const searchTerm = e.target.value;
                //debounce the search input by 500ms
                const timeoutId = setTimeout(() => {
                    router.get(UserController.index().url, { search: searchTerm }, { preserveState: true, replace: true });
                }, 500);

                return () => clearTimeout(timeoutId);
            }}
        />
    </div>)
}

type AccountFormType = {
    first_name?: string;
    last_name?: string;
    middle_name?: string;
    suffix?: string;
    email?: string;
    role?: string;
    birthdate?: string;
    voters: 'yes' | 'no';
    gender: 'male' | 'female';
    address?: string;
    contact_number?: string;
    password?: string;
    password_confirmation?: string;
};

function AccountForm({
    setIsAddNewAccount,
}: {
    setIsAddNewAccount: (value: boolean) => void;
}) {
    const { data, setData, post, errors, setError } = useForm<AccountFormType>({
        first_name: '',
        last_name: '',
        middle_name: '',
        suffix: '',
        email: '',
        role: 'user',
        birthdate: '',
        voters: 'no',
        gender: 'male',
        address: '',
        contact_number: '',
        password: '',
        password_confirmation: '',
    });

    // Check if passwords match
    const passwordsMatch =
        data.password !== '' &&
        data.password_confirmation !== '' &&
        data.password === data.password_confirmation;

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (!passwordsMatch) {
            return; // Don't submit if passwords do not match
        }

        post(UserController.store().url, {
            preserveScroll: true,
            onSuccess: () => setIsAddNewAccount(false),
        });
    };

    return (
        <div className="max-w-3xl p-6">
            <h2 className="mb-4 text-lg font-semibold">Create User Account</h2>

            <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                {/* Email */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Email</label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full rounded-md border p-2"
                        placeholder="user@email.com"
                    />
                    <InputError message={errors.email} />
                </div>

                {/* Password */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Password</label>
                    <input
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="w-full rounded-md border p-2"
                        placeholder="********"
                    />
                    <InputError message={errors.password} />
                </div>

                {/* Confirm Password */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        className={`w-full rounded-md border p-2 ${data.password_confirmation
                            ? passwordsMatch
                                ? 'border-green-500'
                                : 'border-red-500'
                            : ''
                            }`}
                        placeholder="********"
                    />
                    {!passwordsMatch && data.password_confirmation && (
                        <InputError message="Passwords do not match" />
                    )}
                    {passwordsMatch && data.password_confirmation && (
                        <p className="mt-1 text-sm text-green-600">
                            Password match.
                        </p>
                    )}
                </div>

                {/* Role */}
                <div>
                    <label className="text-sm font-medium">Role</label>
                    <select
                        value={data.role}
                        onChange={(e) => setData('role', e.target.value)}
                        className="w-full rounded-md border p-2"
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                    <InputError message={errors.role} />
                </div>

                {/* Registered Voter */}
                <div>
                    <label className="text-sm font-medium">
                        Registered Voter
                    </label>
                    <select
                        value={data.voters}
                        onChange={(e) =>
                            setData('voters', e.target.value as 'yes' | 'no')
                        }
                        className="w-full rounded-md border p-2"
                    >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                    </select>
                    <InputError message={errors.voters} />
                </div>

                {/* Name Fields */}
                <div>
                    <label className="text-sm font-medium">First Name</label>
                    <input
                        value={data.first_name}
                        onChange={(e) => setData('first_name', e.target.value)}
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.first_name} />
                </div>

                <div>
                    <label className="text-sm font-medium">Last Name</label>
                    <input
                        value={data.last_name}
                        onChange={(e) => setData('last_name', e.target.value)}
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.last_name} />
                </div>

                <div>
                    <label className="text-sm font-medium">Middle Name</label>
                    <input
                        value={data.middle_name}
                        onChange={(e) => setData('middle_name', e.target.value)}
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.middle_name} />
                </div>

                <div>
                    <label className="text-sm font-medium">Suffix</label>
                    <input
                        value={data.suffix}
                        onChange={(e) => setData('suffix', e.target.value)}
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.suffix} />
                </div>

                {/* Birthdate */}
                <div>
                    <label className="text-sm font-medium">Birthdate</label>
                    <input
                        value={data.birthdate}
                        onChange={(e) => setData('birthdate', e.target.value)}
                        type="date"
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.birthdate} />
                </div>

                {/* Gender */}
                <div>
                    <label className="text-sm font-medium">Gender</label>
                    <select
                        value={data.gender}
                        onChange={(e) =>
                            setData(
                                'gender',
                                e.target.value as AccountFormType['gender'],
                            )
                        }
                        className="w-full rounded-md border p-2"
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    <InputError message={errors.gender} />
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Address</label>
                    <input
                        value={data.address}
                        onChange={(e) => setData('address', e.target.value)}
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.address} />
                </div>

                {/* Contact Number */}
                <div>
                    <label className="text-sm font-medium">
                        Contact Number
                    </label>
                    <input
                        type="number"
                        value={data.contact_number}
                        onChange={(e) => {
                            if (e.target.value.length <= 11)
                                setData('contact_number', e.target.value);
                            setError('contact_number', '');
                        }}
                        className="w-full rounded-md border p-2"
                    />
                    <InputError message={errors.contact_number} />
                    {data.contact_number &&
                        data.contact_number.length === 11 && (
                            <p className="mt-1 text-sm text-green-600">
                                Accepted.
                            </p>
                        )}
                </div>

                {/* Buttons */}
                <div className="flex gap-2 md:col-span-2">
                    <Button type="submit">Save Account</Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={() => setIsAddNewAccount(false)}
                    >
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    );
}

function UserTable() {
    const { users } = usePage<UserProps>().props;
    const { adminRole, superAdminRole } = useRole();
    return (
        <div className="p-6">
            <h2 className="mb-4 text-lg font-semibold">User Accounts</h2>
            <div className="overflow-x-auto">
                <InfiniteScroll data="users">
                    <table className="w-full border-collapse rounded-md border">
                        <thead className="bg-muted">
                            <tr>
                                <th className="border p-2 text-left">
                                    User ID
                                </th>
                                <th className="border p-2 text-left">Name</th>
                                <th className="border p-2 text-left">Email</th>
                                <th className="border p-2 text-left">Role</th>
                                <th className="border p-2 text-left">
                                    Created At
                                </th>
                                <th className="border p-2 text-center">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.map((user) => (
                                <tr key={user.id} className="hover:bg-muted/50">
                                    <td className="border p-2">{user.id}</td>
                                    <td className="border p-2">{user.name}</td>
                                    <td className="border p-2">{user.email}</td>
                                    <td className="border p-2 uppercase">
                                        {user.role}
                                    </td>
                                    <td className="border p-2">
                                        {user.created_at}
                                    </td>
                                    <td className="border p-2 text-center">
                                        {(superAdminRole || adminRole) && (
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => {
                                                    if (
                                                        confirm(
                                                            'Are you sure you want to delete this user?',
                                                        )
                                                    ) {
                                                        router.post(
                                                            UserController.destroy(
                                                                {
                                                                    user: user.id,
                                                                },
                                                            ).url,
                                                        );
                                                    }
                                                }}
                                            >
                                                Delete
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </InfiniteScroll>
            </div>
        </div>
    );
}
