/**
 * Copies the next posts of the given posts into a new thread.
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
    redirectUrl: string | null;
};
export declare function copyPosts(targetThreadId: number, postIds: number[], lastPostId: number): Promise<ApiResult<Response>>;
export {};
