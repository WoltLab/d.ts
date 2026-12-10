/**
 * Retrieves a rendered lists of threads with a similar topic.
 *
 * @author Olaf Braun
 * @copyright 2001-2025 WoltLab GmbH
 * @license WoltLab License <http://www.woltlab.com/license-agreement.html>
 * @since 6.3
 */
import { ApiResult } from "WoltLabSuite/Core/Api/Result";
export declare function getSimilarThreads(boardID: number, topic: string, languageID: number | null): Promise<ApiResult<string>>;
