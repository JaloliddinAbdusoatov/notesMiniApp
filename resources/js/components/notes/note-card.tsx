import { FileText, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Note = {
    id: number;
    title: string;
    content: string;
    created_at: string;
    updated_at: string;
};

type Props = {
    note: Note;
    onEdit: (trigger: HTMLButtonElement) => void;
    onDelete: (trigger: HTMLButtonElement) => void;
};

const dateFormat = new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeZone: 'UTC',
});

export default function NoteCard({ note, onEdit, onDelete }: Props) {
    return (
        <article className="flex h-full min-w-0 flex-col rounded-xl border bg-card text-card-foreground shadow-xs hover:shadow-sm motion-safe:transition-shadow">
            <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-start gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                        <FileText className="size-4" aria-hidden="true" />
                    </span>
                    <h3
                        className="line-clamp-2 min-w-0 pt-1 text-base leading-snug font-semibold wrap-anywhere"
                        title={note.title}
                    >
                        {note.title}
                    </h3>
                </div>
                <p className="line-clamp-3 text-sm leading-relaxed wrap-anywhere whitespace-pre-line text-muted-foreground">
                    {note.content}
                </p>
            </div>
            <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-1 border-t px-3 py-1 pl-5">
                <time
                    className="text-xs text-muted-foreground"
                    dateTime={note.updated_at}
                    aria-label={`Updated ${dateFormat.format(new Date(note.updated_at))}`}
                >
                    {dateFormat.format(new Date(note.updated_at))}
                </time>
                <div className="flex items-center">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-11 text-muted-foreground"
                        aria-label={`Edit ${note.title}`}
                        title="Edit note"
                        onClick={(event) => onEdit(event.currentTarget)}
                    >
                        <Pencil aria-hidden="true" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-11 text-muted-foreground hover:bg-destructive/10 hover:text-destructive-foreground"
                        aria-label={`Delete ${note.title}`}
                        title="Delete note"
                        onClick={(event) => onDelete(event.currentTarget)}
                    >
                        <Trash2 aria-hidden="true" />
                    </Button>
                </div>
            </div>
        </article>
    );
}
