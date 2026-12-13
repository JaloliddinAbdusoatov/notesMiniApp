import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, FileText } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { home, login, register } from '@/routes';
import { index as notesIndex } from '@/routes/notes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <div className="flex min-h-svh flex-col bg-background">
                <header className="border-b bg-card">
                    <nav
                        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-8"
                        aria-label="Main navigation"
                    >
                        <Link
                            href={home()}
                            className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                            <AppLogo />
                        </Link>
                        {auth.user ? (
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 rounded-lg"
                            >
                                <Link href={notesIndex()}>
                                    My Notes <ArrowRight aria-hidden="true" />
                                </Link>
                            </Button>
                        ) : (
                            <div className="flex gap-1 sm:gap-2">
                                <Button
                                    asChild
                                    variant="ghost"
                                    className="h-11"
                                >
                                    <Link href={login()}>Log in</Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="h-11 rounded-lg"
                                >
                                    <Link href={register()}>Sign up</Link>
                                </Button>
                            </div>
                        )}
                    </nav>
                </header>
                <main className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-12 sm:px-8 sm:py-18 md:grid-cols-[1.1fr_1fr] md:gap-10 lg:gap-16 lg:py-24">
                    <div className="grid min-w-0 justify-items-start gap-5">
                        <h1 className="max-w-xl text-4xl leading-[1.06] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                            A place for the notes you want to keep.
                        </h1>
                        <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Save ideas, study notes, and reminders. Find them
                            again by searching for any word from the title or
                            content.
                        </p>
                        <Button asChild className="h-11 rounded-lg">
                            <Link href={auth.user ? notesIndex() : register()}>
                                {auth.user
                                    ? 'Open My Notes'
                                    : 'Create an account'}
                                <ArrowRight aria-hidden="true" />
                            </Link>
                        </Button>
                    </div>
                    <figure className="min-w-0 rounded-2xl border bg-card p-4 text-card-foreground shadow-sm sm:p-6">
                        <figcaption className="border-b pb-3 text-sm font-semibold">
                            Example notes
                        </figcaption>
                        <ul className="grid gap-3 pt-4">
                            <li className="flex items-start gap-3 rounded-lg border bg-background p-3 sm:p-4">
                                <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                                    <FileText
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                </span>
                                <div className="grid gap-1">
                                    <p className="text-sm font-semibold">
                                        Study checklist
                                    </p>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        Review the course notes and write one
                                        question for the next session.
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 rounded-lg border bg-background p-3 sm:p-4">
                                <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                                    <FileText
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                </span>
                                <div className="grid gap-1">
                                    <p className="text-sm font-semibold">
                                        Ideas for the weekend
                                    </p>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        Try the new bakery and make a list of
                                        books to borrow.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </figure>
                </main>
            </div>
        </>
    );
}
