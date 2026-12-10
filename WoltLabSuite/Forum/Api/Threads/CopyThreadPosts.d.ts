/**
 * Copies the next posts of a thread into its copy.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
import { ApiResult } from "WoltLabSuite/Core/Api/Result";
type Response = {
    lastPostID: number | null;
    completed: boolean;
};
export declare function copyThreadPosts(threadId: number, targetThreadId: number, lastPostId: number): Promise<ApiResult<Response>>;
export {};
