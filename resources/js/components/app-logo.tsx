import { NotebookPen } from 'lucide-react';

export default function AppLogo() {
    return (
        <span className="inline-flex min-w-0 items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                <NotebookPen className="size-[18px]" aria-hidden="true" />
            </span>
            <span className="truncate text-sm font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
                Notes App
            </span>
        </span>
    );
}
