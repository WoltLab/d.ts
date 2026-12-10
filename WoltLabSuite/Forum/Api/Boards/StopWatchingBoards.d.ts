/**
 * Stops watching the given boards for the active user, an empty list stops watching all boards.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
export declare function stopWatchingBoards(boardIds: number[]): Promise<void>;
