/**
 * Refreshes the package database and returns the list of the suggested packages
 * that can be installed.
 *
 * @author Alexander Ebert
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 * @woltlabExcludeBundle tiny
 */
import { ApiResult } from "WoltLabSuite/Core/Api/Result";
export type Response = {
    template: string;
};
export declare function resolveSuggestedPackages(packageIds: number[], suggestions: string[]): Promise<ApiResult<Response>>;
