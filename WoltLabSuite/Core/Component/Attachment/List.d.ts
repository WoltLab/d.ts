export declare function setup(editorId: string): void;
/**
 * Deletes the attachments of the editor that have been uploaded but not yet
 * been assigned to an object. The attachments must be deleted explicitly
 * when a message is discarded, because the temporary hash of the attachments
 * is stable and they would otherwise reappear in the form.
 *
 * Resetting the editor is not sufficient, because a reset only removes the
 * attachments from the list.
 *
 * @since 6.3
 */
export declare function deleteUnsavedAttachments(editorId: string): Promise<void>;
