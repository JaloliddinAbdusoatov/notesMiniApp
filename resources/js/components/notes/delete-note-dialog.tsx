import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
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
import { Spinner } from '@/components/ui/spinner';
import { destroy } from '@/routes/notes';
import type { Note } from './note-card';

type Props = {
    note: Note;
    onClose: () => void;
    restoreFocus: () => void;
};

export default function DeleteNoteDialog({
    note,
    onClose,
    restoreFocus,
}: Props) {
    const [requestError, setRequestError] = useState('');
    const cancelButton = useRef<HTMLButtonElement>(null);
    const { submit, processing } = useForm({});

    function remove() {
        if (processing) {
            return;
        }

        setRequestError('');
        const fail = () => {
            setRequestError('The note could not be deleted. Try again.');
            return false;
        };

        submit(destroy(note.id), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Note deleted successfully.');
                onClose();
            },
            onError: () => {
                fail();
            },
            onHttpException: fail,
            onNetworkError: fail,
        });
    }

    return (
        <Dialog
            open
            onOpenChange={(open) => {
                if (!open && !processing) onClose();
            }}
        >
            <DialogContent
                role="alertdialog"
                className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:max-w-md sm:p-6"
                onOpenAutoFocus={(event) => {
                    event.preventDefault();
                    cancelButton.current?.focus();
                }}
                onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    restoreFocus();
                }}
                onInteractOutside={(event) => event.preventDefault()}
                aria-busy={processing}
            >
                <DialogHeader className="gap-3 pr-6 text-left">
                    <DialogTitle>Delete note?</DialogTitle>
                    <DialogDescription className="wrap-anywhere">
                        <strong className="font-semibold text-foreground">
                            “{note.title}”
                        </strong>{' '}
                        will be permanently deleted. This action cannot be
                        undone.
                    </DialogDescription>
                </DialogHeader>
                <InputError role="alert" message={requestError} />
                <DialogFooter>
                    <Button
                        ref={cancelButton}
                        type="button"
                        className="h-11"
                        variant="outline"
                        disabled={processing}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        className="h-11"
                        variant="destructive"
                        disabled={processing}
                        onClick={remove}
                    >
                        {processing ? (
                            <>
                                <Spinner aria-hidden="true" /> Deleting…
                            </>
                        ) : (
                            'Delete note'
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
