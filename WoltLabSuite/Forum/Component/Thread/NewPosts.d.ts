/**
 * Checks for new posts once the last post on the last page of a thread
 * becomes visible and offers to load them into the post list view.
 *
 * The active page is rendered again, the posts that are already shown are
 * kept and everything after the last of them is replaced with the freshly
 * rendered tail. This keeps the post numbers, ads and modification log
 * entries consistent without touching the posts the user interacts with.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
/**
 * Loads the posts that have been created after the last post that is shown
 * and that fit on the active page.
 */
export declare function loadNewPosts(listViewId: string, threadId: number): Promise<void>;
/**
 * Checks for new posts on demand, for example when a push message reports a
 * new post. Does nothing unless the last page of the thread is shown.
 */
export declare function checkForNewPosts(): void;
export declare function setup(listViewId: string, threadId: number): void;
