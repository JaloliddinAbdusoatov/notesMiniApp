import { Head } from '@inertiajs/react';
import {
    ArrowDownWideNarrow,
    FileText,
    Plus,
    Search,
    SearchX,
    X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import DeleteNoteDialog from '@/components/notes/delete-note-dialog';
import NoteCard from '@/components/notes/note-card';
import type { Note } from '@/components/notes/note-card';
import NoteEditorDialog from '@/components/notes/note-editor-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { index } from '@/routes/notes';

type Modal = { type: 'create' } | { type: 'edit' | 'delete'; note: Note };

const compareTitle = new Intl.Collator('en', {
    sensitivity: 'base',
    numeric: true,
});

const sortOptions = [
    {
        value: 'newest',
        label: 'Recently created',
        compare: (a: Note, b: Note) =>
            Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id,
    },
    {
        value: 'oldest',
        label: 'Oldest first',
        compare: (a: Note, b: Note) =>
            Date.parse(a.created_at) - Date.parse(b.created_at) || a.id - b.id,
    },
    {
        value: 'updated',
        label: 'Recently updated',
        compare: (a: Note, b: Note) =>
            Date.parse(b.updated_at) - Date.parse(a.updated_at) || b.id - a.id,
    },
    {
        value: 'title-asc',
        label: 'Title A–Z',
        compare: (a: Note, b: Note) => compareTitle.compare(a.title, b.title),
    },
    {
        value: 'title-desc',
        label: 'Title Z–A',
        compare: (a: Note, b: Note) => compareTitle.compare(b.title, a.title),
    },
];

export default function Index({ notes }: { notes: Note[] }) {
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState('newest');
    const [modal, setModal] = useState<Modal | null>(null);
    const modalTrigger = useRef<HTMLButtonElement>(null);
    const newNoteButton = useRef<HTMLButtonElement>(null);
    const searchInput = useRef<HTMLInputElement>(null);
    const search = query.trim().toLowerCase();
    const compare = sortOptions.find(
        (option) => option.value === sort,
    )?.compare;
    const visibleNotes = notes
        .filter(
            (note) =>
                note.title.toLowerCase().includes(search) ||
                note.content.toLowerCase().includes(search),
        )
        .sort(compare);
    const totalLabel = `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`;

    function openModal(value: Modal, trigger: HTMLButtonElement) {
        modalTrigger.current = trigger;
        setModal(value);
    }

    function restoreFocus() {
        const trigger = modalTrigger.current;
        (trigger?.isConnected ? trigger : newNoteButton.current)?.focus();
    }

    function clearSearch() {
        setQuery('');
        searchInput.current?.focus();
    }

    return (
        <>
            <Head title="My Notes" />
            <section
                className="mx-auto flex w-full max-w-[92rem] flex-col gap-6 px-4 py-6 sm:px-7 md:gap-8 lg:px-10 lg:py-9 2xl:px-12"
                aria-labelledby="notes-title"
            >
                <header className="flex flex-wrap items-end justify-between gap-4">
                    <div className="grid gap-2">
                        <h1
                            className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
                            id="notes-title"
                        >
                            My Notes
                        </h1>
                        <p className="text-sm text-muted-foreground sm:text-base">
                            Keep track of ideas, reminders, and things to come
                            back to.
                        </p>
                    </div>
                    <Button
                        ref={newNoteButton}
                        type="button"
                        className="h-11 rounded-lg px-4"
                        onClick={(event) =>
                            openModal({ type: 'create' }, event.currentTarget)
                        }
                    >
                        <Plus aria-hidden="true" /> New note
                    </Button>
                </header>

                <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 shadow-xs sm:grid-cols-[minmax(0,1fr)_auto]">
                    <div className="relative min-w-0 sm:max-w-lg">
                        <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute top-3.5 left-3 size-4 text-muted-foreground"
                        />
                        <Input
                            ref={searchInput}
                            aria-label="Search notes"
                            placeholder="Search notes…"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            className="h-11 bg-background pr-11 pl-9"
                        />
                        {query !== '' && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute top-0 right-0 size-11 text-muted-foreground"
                                aria-label="Clear search"
                                onClick={clearSearch}
                            >
                                <X aria-hidden="true" />
                            </Button>
                        )}
                    </div>
                    <Select value={sort} onValueChange={setSort}>
                        <SelectTrigger
                            aria-label="Sort notes"
                            className="w-full bg-background data-[size=default]:h-11 sm:w-48"
                        >
                            <ArrowDownWideNarrow
                                className="size-4 shrink-0 text-muted-foreground"
                                aria-hidden="true"
                            />
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {sortOptions.map((option) => (
                                <SelectItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <section
                    className="grid min-w-0 gap-3"
                    aria-labelledby="all-notes-title"
                >
                    <header className="flex flex-wrap items-center justify-between gap-2">
                        <h2
                            className="text-sm font-semibold"
                            id="all-notes-title"
                        >
                            {search ? 'Search results' : 'All notes'}
                        </h2>
                        <p
                            className="text-sm text-muted-foreground tabular-nums"
                            role="status"
                        >
                            {search
                                ? `${visibleNotes.length} of ${totalLabel}`
                                : totalLabel}
                        </p>
                    </header>

                    {visibleNotes.length > 0 ? (
                        <ul className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {visibleNotes.map((note) => (
                                <li key={note.id} className="min-w-0">
                                    <NoteCard
                                        note={note}
                                        onEdit={(trigger) =>
                                            openModal(
                                                { type: 'edit', note },
                                                trigger,
                                            )
                                        }
                                        onDelete={(trigger) =>
                                            openModal(
                                                { type: 'delete', note },
                                                trigger,
                                            )
                                        }
                                    />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-5 py-10 text-center sm:py-14">
                            <span className="grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground">
                                {notes.length === 0 ? (
                                    <FileText
                                        className="size-5"
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <SearchX
                                        className="size-5"
                                        aria-hidden="true"
                                    />
                                )}
                            </span>
                            <h3 className="text-lg font-semibold">
                                {notes.length === 0
                                    ? 'No notes yet'
                                    : 'No matching notes'}
                            </h3>
                            <p className="max-w-sm text-sm text-muted-foreground">
                                {notes.length === 0
                                    ? 'Create a note to start your collection.'
                                    : 'Try a different word from a title or note.'}
                            </p>
                            {notes.length === 0 ? (
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-11"
                                    onClick={(event) =>
                                        openModal(
                                            { type: 'create' },
                                            event.currentTarget,
                                        )
                                    }
                                >
                                    Create a note
                                </Button>
                            ) : (
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-11"
                                    onClick={clearSearch}
                                >
                                    Clear search
                                </Button>
                            )}
                        </div>
                    )}
                </section>
            </section>
            {modal?.type === 'delete' && (
                <DeleteNoteDialog
                    note={modal.note}
                    onClose={() => setModal(null)}
                    restoreFocus={restoreFocus}
                />
            )}
            {modal && modal.type !== 'delete' && (
                <NoteEditorDialog
                    note={modal.type === 'edit' ? modal.note : null}
                    onClose={() => setModal(null)}
                    restoreFocus={restoreFocus}
                />
            )}
        </>
    );
}

Index.layout = { breadcrumbs: [{ title: 'My Notes', href: index() }] };
