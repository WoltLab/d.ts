/**
 * Handles the relations between posts and their replies in the post list:
 * expanding the list of replies below a post, which is loaded on demand, and
 * scrolling to replied and replying posts that are shown on the active page.
 *
 * Individually rendered posts, e.g. after an edit, always link to the full
 * url of the post, even if it is shown on the active page.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
export declare function setup(): void;
