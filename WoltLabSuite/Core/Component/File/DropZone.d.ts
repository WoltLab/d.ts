/**
 * Turns an element into a drop zone for a drop target, usually a
 * `<woltlab-core-file-upload>` element. Files dropped anywhere on the `area`
 * are passed to the target's `uploadFiles()` and clicking the zone calls its
 * `click()` to open the file picker.
 *
 * A caller passes its own target when the files do not go to a single upload
 * element, e.g. to route them to one of several upload elements.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
export type DropTarget = {
    click(): void;
    uploadFiles(files: File[]): void;
};
export declare function setupDropZone(zone: HTMLElement, area: HTMLElement, target: DropTarget): void;
