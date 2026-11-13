/**
 * Discards a pending upload that has been started through `upload()`.
 *
 * @author Alexander Ebert
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
import { ApiResult } from "../Result";
/**
 * Deletes the temporary upload and the chunks received so far. Fails with a
 * validation error for unknown identifiers, which includes uploads that have
 * already been completed.
 */
export declare function abortUpload(identifier: string): Promise<ApiResult<[]>>;
