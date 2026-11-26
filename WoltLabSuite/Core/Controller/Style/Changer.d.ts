/**
 * Dropdown based style changer.
 *
 * The compact page footer renders the dropdown itself, other templates only provide
 * a `.jsButtonStyleChanger` button that is turned into a dropdown.
 *
 * @author  Alexander Ebert, Marcel Werk
 * @copyright  2001-2026 WoltLab GmbH
 * @license  GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @woltlabExcludeBundle all
 */
export type StyleChangerStyle = {
    styleId: number;
    name: string;
    active: boolean;
};
/**
 * Adds the style changer to the page footer.
 */
export declare function setup(styles: StyleChangerStyle[]): void;
/**
 * Opens the style changer dropdown.
 *
 * @deprecated 6.3 The style changer is a dropdown that opens through its toggle button.
 */
export declare function showDialog(event: MouseEvent): void;
