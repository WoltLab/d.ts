/**
 * Manages the board permissions of a user group or a user.
 *
 * @author Alexander Ebert, Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
/**
 * Option values grouped by ACL option id and board id, `1` grants and `0` denies.
 *
 * Empty PHP arrays are encoded as `[]`, therefore arrays are accepted as well.
 */
type OptionValues = Record<string, Record<string, number> | []> | [];
export declare function setup(container: HTMLElement, values: OptionValues, groupValues: OptionValues, userGroupOptionValues: Record<string, number> | []): void;
export {};
