/**
 * Data handler for the values of a user group option for multiple user groups.
 *
 * The form elements are provided by the user group option types and use the
 * name of the option, the elements are renamed to be unique per user group.
 *
 * @author Marcel Werk
 * @copyright 2001-2026 WoltLab GmbH
 * @license GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 * @since 6.3
 */
import Field from "./Field";
import { FormBuilderData } from "../Data";
type FormElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
declare class UserGroupOptionValues extends Field {
    protected init(fieldId: string): void;
    protected getGroups(): HTMLElement[];
    protected getFormElements(group: HTMLElement): FormElement[];
    protected prepareGroup(group: HTMLElement): void;
    protected getGroupValue(group: HTMLElement): unknown;
    protected _getData(): FormBuilderData;
}
export = UserGroupOptionValues;
