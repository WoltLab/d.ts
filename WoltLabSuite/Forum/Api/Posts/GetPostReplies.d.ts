/**
 * Renders the list of replies to a post.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
export type Response = {
    template: string;
};
export declare function getPostReplies(postId: number): Promise<Response>;
