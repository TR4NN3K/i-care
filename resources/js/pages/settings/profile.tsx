import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';

import DeleteUser from '@/components/delete-user';
import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { edit } from '@/routes/profile';
import { FormEventHandler } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Profile settings',
        href: edit().url,
    },
];

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall
                        title="Profile information"
                        description="Update your name and email address"
                    />
                    <AccountForm />
                </div>

                <DeleteUser />
            </SettingsLayout>
        </AppLayout>
    );
}

type AccountFormType = {
    email?: string;

    contact_number?: string;
};

function AccountForm() {
    const { data, setData, post, errors, setError } = useForm<AccountFormType>({
        email: '',
        contact_number: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
    };

    return (
        <div className="max-w-3xl p-6">
            <h2 className="mb-4 text-lg font-semibold">Create User Account</h2>

            <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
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
                    <Button type="button" variant="destructive">
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    );
}
