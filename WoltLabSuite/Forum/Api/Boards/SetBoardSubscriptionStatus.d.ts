/**
 * Sets the subscription status of the active user for a board.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
export type SubscriptionStatus = "normal" | "ignoring" | "threadsOnly" | "threadsAndPosts";
export declare function setBoardSubscriptionStatus(boardId: number, status: SubscriptionStatus): Promise<void>;
