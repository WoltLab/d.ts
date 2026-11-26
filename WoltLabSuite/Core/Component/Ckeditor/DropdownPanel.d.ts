/**
 * Limits the automatic placement of toolbar dropdown panels to the visible
 * area of the surrounding dialog.
 *
 * Dropdown panels are rendered inside the toolbar and are therefore part of
 * the dialog's scrollable content area. CKEditor only checks the viewport
 * when picking the panel position, which causes panels near the right edge of
 * the toolbar to overflow the dialog and make its content horizontally
 * scrollable.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 * @woltlabExcludeBundle tiny
 */
import type { CKEditor5 } from "@woltlab/editor";
export declare function setup(editor: CKEditor5.ClassicEditor, modules: typeof CKEditor5): void;
