/**
 * Promise-based API to submit a form builder form that is embedded directly
 * into a page to a PSR-15 controller.
 *
 * The form is expected to be the only content of the container element. The
 * controller responds with `{ form }` if the validation failed and with
 * `{ form, result }` on success, the form is re-rendered in both cases.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
type SuccessCallback<T> = (result: T) => void | Promise<void>;
/**
 * Sets up the form with the given id that has been rendered into the given
 * container. The callback is invoked with the result of a successful
 * submission after the form has been reset.
 */
export declare function setupInlineForm<T = unknown>(container: HTMLElement, formId: string, endpoint: string, onSuccess: SuccessCallback<T>): void;
export {};
