/**
 * Promise-based API to submit a form builder form that is embedded directly
 * into a page to a PSR-15 controller.
 *
 * The form is expected to be the only content of the container element. The
 * controller responds with `{ form }` if the validation failed and with
 * `{ form, result }` on success, the form is re-rendered in both cases. A
 * successful response without a form (`{ result }`) destroys the form after
 * the callback has settled, which is used by forms that are only shown
 * temporarily, e.g. to edit a message. This allows the form to remain visible
 * until the caller has replaced it. The callback must replace or remove the
 * container itself and must not render into it, because the container is
 * emptied afterwards.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
type SuccessCallback<T> = (result: T) => void | Promise<void>;
export type InlineFormHandle = {
    /**
     * Destroys the editors, discards their drafts and removes the form from
     * the container.
     */
    destroy(): Promise<void>;
    /**
     * Discards the input of the editors by deleting the uploaded attachments
     * and resetting the editors, which also removes their drafts. The form
     * remains usable afterwards.
     *
     * Attachments that already belong to an existing message are preserved.
     */
    discard(): Promise<void>;
};
/**
 * Sets up the form with the given id that has been rendered into the given
 * container. The callback is invoked with the result of a successful
 * submission after the form has been reset or before it is destroyed. In the
 * latter case the callback must not render into the container.
 */
export declare function setupInlineForm<T = unknown>(container: HTMLElement, formId: string, endpoint: string, onSuccess: SuccessCallback<T>): InlineFormHandle;
export {};
