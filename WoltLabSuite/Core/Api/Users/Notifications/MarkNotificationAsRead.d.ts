/**
 * Marks a notification of the active user as read.
 *
 * @author Alexander Ebert
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 * @woltlabExcludeBundle tiny
 */
type Response = {
    totalCount: number;
};
export declare function markNotificationAsRead(notificationId: number): Promise<Response>;
export {};
