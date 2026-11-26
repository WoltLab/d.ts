/**
 * Gets a text module including the HTML that is inserted into the editor.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
export type TextModuleData = {
    textModuleID: number;
    title: string;
    message: string;
};
export declare function getTextModule(textModuleId: number): Promise<TextModuleData>;
