import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="iCare – Web-Based Resident Information System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700"
                    rel="stylesheet"
                />
            </Head>

            <div className="flex min-h-screen flex-col items-center justify-between bg-gradient-to-br from-green-50 via-green-100 to-green-200 px-6 text-green-900 dark:from-[#0a120a] dark:to-[#0f1a0f] dark:text-green-100">
                {/* NAVBAR */}
                <header className="w-full max-w-7xl py-6">
                    <nav className="flex flex-col items-center gap-4 text-sm sm:flex-row sm:justify-between">
                        <h1 className="text-xl font-bold tracking-tight text-green-700 dark:text-green-200">
                            iCare
                        </h1>

                        <div className="flex gap-4">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="rounded-md border border-green-300 px-4 py-1.5 hover:bg-green-100 dark:border-green-700 dark:hover:bg-green-900"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="px-4 py-1.5 hover:underline"
                                    >
                                        Log in
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href={register()}
                                            className="rounded-md bg-green-600 px-4 py-1.5 text-white hover:bg-green-700"
                                        >
                                            Register
                                        </Link>
                                    )}
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                {/* MAIN CONTENT */}
                <main className="flex w-full max-w-4xl flex-1 flex-col items-center justify-center text-center">
                    <h2 className="mb-6 text-4xl leading-tight font-bold lg:text-5xl">
                        iCare: A Web-Based Resident Information and <br />
                        <span className="text-green-600">
                            Service Request System
                        </span>
                    </h2>

                    <p className="mb-10 max-w-2xl text-lg text-green-800/80 dark:text-green-200/80">
                        A centralized and efficient platform designed to help
                        barangays manage resident records, streamline service
                        requests, and enhance community engagement through
                        secure and digital solutions.
                    </p>

                    <div className="mb-14 flex flex-wrap justify-center gap-4">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
                            >
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={register()}
                                    className="rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
                                >
                                    Get Started
                                </Link>
                                <Link
                                    href={login()}
                                    className="rounded-lg border border-green-400 px-6 py-3 hover:bg-green-100 dark:border-green-700 dark:hover:bg-green-900"
                                >
                                    Log In
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="w-full max-w-xl rounded-2xl border border-green-200 bg-white p-8 text-left shadow-lg dark:border-green-800 dark:bg-[#0f1a0f]">
                        <h3 className="mb-4 text-center text-lg font-semibold text-green-700 dark:text-green-200">
                            Key Features
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                📋 Centralized Resident Information Management
                            </li>
                            <li>🛠️ Online Barangay Service Requests</li>
                            <li>🔐 Secure Role-Based Access</li>
                            <li>📊 Organized and Transparent Records</li>
                            <li>
                                ⚡ Faster Processing and Improved Efficiency
                            </li>
                        </ul>
                    </div>
                </main>

                {/* FOOTER */}
                <footer className="py-6 text-center text-sm text-green-800/70 dark:text-green-200/70">
                    © {new Date().getFullYear()} iCare
                </footer>
            </div>
        </>
    );
}
