/**
 * Renders the notices of a page and object that are visible to the active user.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
type Response = {
    template: string;
};
export declare function renderPageNotices(pageId: number, pageObjectId: number | undefined): Promise<Response>;
export {};
