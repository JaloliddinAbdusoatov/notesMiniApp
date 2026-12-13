import { useForm } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store, update } from '@/routes/notes';
import type { Note } from './note-card';

type Props = {
    note: Note | null;
    onClose: () => void;
    restoreFocus: () => void;
};

const titleLimit = 255;
const contentLimit = 10000;

export default function NoteEditorDialog({
    note,
    onClose,
    restoreFocus,
}: Props) {
    const form = useForm({
        title: note?.title ?? '',
        content: note?.content ?? '',
    });
    const [discarding, setDiscarding] = useState(false);
    const [requestError, setRequestError] = useState('');
    const titleInput = useRef<HTMLInputElement>(null);
    const contentInput = useRef<HTMLTextAreaElement>(null);
    const keepEditing = useRef<HTMLButtonElement>(null);
    const { isDirty, processing } = form;
    const { title: titleError, content: contentError } = form.errors;

    useEffect(() => {
        if (!isDirty) {
            return;
        }

        function warnBeforeLeaving(event: BeforeUnloadEvent) {
            event.preventDefault();
            event.returnValue = true;
        }

        window.addEventListener('beforeunload', warnBeforeLeaving);
        return () =>
            window.removeEventListener('beforeunload', warnBeforeLeaving);
    }, [isDirty]);

    useEffect(() => {
        if (discarding) {
            keepEditing.current?.focus();
        } else if (!processing && titleError) {
            titleInput.current?.focus();
        } else if (!processing && contentError) {
            contentInput.current?.focus();
        }
    }, [discarding, processing, titleError, contentError]);

    function requestClose() {
        if (processing) {
            return;
        }

        if (isDirty) {
            setDiscarding(true);
            return;
        }

        onClose();
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (processing || discarding) {
            return;
        }

        setRequestError('');
        const fail = () => {
            setRequestError(
                'The note could not be saved. Your changes are still here. Try again.',
            );
            return false;
        };

        form.submit(note ? update.put(note.id) : store(), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(
                    note
                        ? 'Note updated successfully.'
                        : 'Note created successfully.',
                );
                onClose();
            },
            onHttpException: fail,
            onNetworkError: fail,
        });
    }

    return (
        <Dialog
            open
            onOpenChange={(open) => {
                if (!open) requestClose();
            }}
        >
            <DialogContent
                className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto overscroll-contain p-5 sm:max-w-xl sm:p-6"
                onOpenAutoFocus={(event) => {
                    event.preventDefault();
                    titleInput.current?.focus();
                }}
                onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    restoreFocus();
                }}
                onInteractOutside={(event) => {
                    if (isDirty || processing) event.preventDefault();
                }}
            >
                <DialogHeader className="pr-6 text-left">
                    <DialogTitle className="text-xl">
                        {note ? 'Edit note' : 'New note'}
                    </DialogTitle>
                    <DialogDescription>
                        Give your note a title and write what you want to keep.
                    </DialogDescription>
                </DialogHeader>
                <form
                    onSubmit={submit}
                    className="flex flex-col gap-5"
                    aria-busy={processing}
                >
                    <fieldset
                        disabled={processing || discarding}
                        className="grid min-w-0 gap-5"
                    >
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between gap-2">
                                <Label htmlFor="note-title">Title</Label>
                                <span
                                    className="text-xs text-muted-foreground tabular-nums"
                                    id="note-title-count"
                                >
                                    {form.data.title.length} / {titleLimit}
                                </span>
                            </div>
                            <Input
                                ref={titleInput}
                                id="note-title"
                                className="h-11 bg-background"
                                value={form.data.title}
                                maxLength={titleLimit}
                                placeholder="Note title"
                                aria-required="true"
                                aria-invalid={Boolean(form.errors.title)}
                                aria-describedby={
                                    form.errors.title
                                        ? 'note-title-error note-title-count'
                                        : 'note-title-count'
                                }
                                onChange={(event) =>
                                    form.setData('title', event.target.value)
                                }
                            />
                            <InputError
                                id="note-title-error"
                                role="alert"
                                message={form.errors.title}
                            />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between gap-2">
                                <Label htmlFor="note-content">Content</Label>
                                <span
                                    className="text-xs text-muted-foreground tabular-nums"
                                    id="note-content-count"
                                >
                                    {form.data.content.length} / {contentLimit}
                                </span>
                            </div>
                            <textarea
                                ref={contentInput}
                                id="note-content"
                                className="min-h-32 w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-base leading-relaxed shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive"
                                value={form.data.content}
                                rows={6}
                                maxLength={contentLimit}
                                placeholder="Write your note…"
                                aria-required="true"
                                aria-invalid={Boolean(form.errors.content)}
                                aria-describedby={
                                    form.errors.content
                                        ? 'note-content-error note-content-count'
                                        : 'note-content-count'
                                }
                                onChange={(event) =>
                                    form.setData('content', event.target.value)
                                }
                            />
                            <InputError
                                id="note-content-error"
                                role="alert"
                                message={form.errors.content}
                            />
                        </div>
                    </fieldset>
                    <InputError role="alert" message={requestError} />
                    {discarding ? (
                        <div className="grid gap-3 rounded-lg border bg-muted p-3">
                            <p className="text-sm" role="status">
                                Discard your unsaved changes?
                            </p>
                            <DialogFooter>
                                <Button
                                    ref={keepEditing}
                                    type="button"
                                    className="h-11"
                                    variant="outline"
                                    onClick={() => {
                                        setDiscarding(false);
                                        requestAnimationFrame(() =>
                                            titleInput.current?.focus(),
                                        );
                                    }}
                                >
                                    Keep editing
                                </Button>
                                <Button
                                    type="button"
                                    className="h-11"
                                    variant="destructive"
                                    onClick={onClose}
                                >
                                    Discard changes
                                </Button>
                            </DialogFooter>
                        </div>
                    ) : (
                        <DialogFooter>
                            <Button
                                type="button"
                                className="h-11"
                                variant="outline"
                                disabled={processing}
                                onClick={requestClose}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="h-11"
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <Spinner aria-hidden="true" /> Saving…
                                    </>
                                ) : note ? (
                                    'Update note'
                                ) : (
                                    'Save note'
                                )}
                            </Button>
                        </DialogFooter>
                    )}
                </form>
            </DialogContent>
        </Dialog>
    );
}
