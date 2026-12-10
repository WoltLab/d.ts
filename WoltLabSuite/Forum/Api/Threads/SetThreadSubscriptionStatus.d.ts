/**
 * Sets the subscription status of the active user for a thread.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
export type SubscriptionStatus = "normal" | "watching" | "ignoring";
export declare function setThreadSubscriptionStatus(threadId: number, status: SubscriptionStatus): Promise<void>;
