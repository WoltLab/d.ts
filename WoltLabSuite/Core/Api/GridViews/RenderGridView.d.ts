/**
 * Renders a complete grid view, including its header and the first page of
 * rows.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
type Response = {
    gridView: string;
};
export declare function renderGridView(gridViewClass: string, pageNo?: number, sortField?: string, sortOrder?: string, filters?: Map<string, string>, gridViewParameters?: Map<string, string | string[]>): Promise<Response>;
export {};
