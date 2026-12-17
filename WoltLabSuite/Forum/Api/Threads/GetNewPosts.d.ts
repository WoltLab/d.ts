/**
 * Renders the items of the given page of the post list view of a thread and
 * marks the rendered posts as read.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
export type Response = {
    nextPageNotice: string;
    pageNo: number;
    pages: number;
    template: string;
};
export declare function getNewPosts(threadId: number, pageNo: number): Promise<Response>;
