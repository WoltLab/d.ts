/**
 * Returns the number of posts in a thread that have been created after the
 * given time.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
import { ApiResult } from "WoltLabSuite/Core/Api/Result";
export declare function getNewPostsCount(threadId: number, lastPostTime: number): Promise<ApiResult<number>>;
