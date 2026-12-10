/**
 * Marks all threads of all boards as read.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
import { ApiResult } from "WoltLabSuite/Core/Api/Result";
export declare function markAllBoardsAsRead(): Promise<ApiResult<[]>>;
