/**
 * Gets the html code for the rendering of a post popover.
 *
 * @author  Marcel Werk
 * @copyright  2001-2025 WoltLab GmbH
 * @license  WoltLab License <http://www.woltlab.com/license-agreement.html>
 */
import { ApiResult } from "WoltLabSuite/Core/Api/Result";
export declare function getPostPopover(postId: number): Promise<ApiResult<string>>;
