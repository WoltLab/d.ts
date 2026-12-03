/**
 * Retrieves the latest notifications of the active user for the user menu.
 *
 * @author Alexander Ebert
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 * @woltlabExcludeBundle tiny
 */
import type { UserMenuData } from "WoltLabSuite/Core/Ui/User/Menu/Data/Provider";
type Response = {
    items: UserMenuData[];
    totalCount: number;
};
export declare function getUserMenuItems(): Promise<Response>;
export {};
