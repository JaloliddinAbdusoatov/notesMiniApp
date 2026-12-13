import { Link } from '@inertiajs/react';
import AppLogo from '@/components/app-logo';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col bg-background">
            <header className="border-b bg-card">
                <div className="mx-auto flex max-w-6xl items-center px-4 py-3 sm:px-8">
                    <Link
                        href={home()}
                        className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                        <AppLogo />
                    </Link>
                </div>
            </header>
            <main className="grid flex-1 place-items-center p-4 py-8 sm:px-8 sm:py-12">
                <div className="grid w-full max-w-md gap-6 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm sm:p-8">
                    <header className="grid gap-2">
                        <h1 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                            {title}
                        </h1>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {description}
                        </p>
                    </header>
                    {children}
                </div>
            </main>
        </div>
    );
}
