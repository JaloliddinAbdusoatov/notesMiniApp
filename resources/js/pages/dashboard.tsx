import { Head, Link } from '@inertiajs/react';
import { ArrowRight, NotebookPen } from 'lucide-react';
import { useState } from 'react';
import PendingInvitationsModal from '@/components/pending-invitations-modal';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { index as notesIndex } from '@/routes/notes';
import type { DashboardInvitation } from '@/types';

type Props = {
    pendingInvitations?: DashboardInvitation[];
};

export default function Dashboard({ pendingInvitations = [] }: Props) {
    const [showInvitations, setShowInvitations] = useState(
        pendingInvitations.length > 0,
    );

    return (
        <>
            <Head title="Dashboard" />
            <PendingInvitationsModal
                invitations={pendingInvitations}
                open={pendingInvitations.length > 0 && showInvitations}
                onOpenChange={setShowInvitations}
            />
            <section
                aria-labelledby="dashboard-title"
                className="mx-auto grid w-full max-w-[92rem] gap-6 px-4 py-6 sm:px-7 md:gap-8 lg:px-10 lg:py-9 2xl:px-12"
            >
                <header className="grid gap-2">
                    <h1
                        id="dashboard-title"
                        className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
                    >
                        Dashboard
                    </h1>
                    <p className="text-sm text-muted-foreground sm:text-base">
                        Open your personal notes or switch teams from the
                        sidebar.
                    </p>
                </header>
                <section className="grid max-w-2xl gap-4 rounded-xl border bg-card p-5 text-card-foreground shadow-xs sm:p-6">
                    <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                        <NotebookPen className="size-5" aria-hidden="true" />
                    </span>
                    <div className="grid gap-1">
                        <h2 className="text-xl font-semibold tracking-tight">
                            My Notes
                        </h2>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Create a note or pick up where you left off.
                        </p>
                    </div>
                    <Button asChild className="h-11 w-fit rounded-lg">
                        <Link href={notesIndex()}>
                            Open notes <ArrowRight aria-hidden="true" />
                        </Link>
                    </Button>
                </section>
            </section>
        </>
    );
}

Dashboard.layout = (props: { currentTeam?: { slug: string } | null }) => ({
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: props.currentTeam ? dashboard(props.currentTeam.slug) : '/',
        },
    ],
});
