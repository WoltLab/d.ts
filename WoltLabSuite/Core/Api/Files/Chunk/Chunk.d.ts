import { ApiResult } from "../../Result";
export type ResponseIncomplete = {
    completed: false;
};
export type ResponseCompleted = {
    completed: true;
    generateThumbnails: boolean;
    fileID: number;
    objectTypeID: number | null;
    mimeType: string;
    link: string;
    data: Record<string, unknown>;
};
export type Response = ResponseIncomplete | ResponseCompleted;
/**
 * Uploads a single chunk of a file.
 *
 * Aborting the request through `signal` rejects the returned promise with an
 * `AbortError`. The server may still have stored the chunk, and when it was
 * the last missing one, it may have created the file without the client ever
 * learning about it. Do not abort the request of the final chunk, wait for it
 * and delete the resulting file instead.
 */
export declare function uploadChunk(identifier: string, sequenceNo: number, checksum: string, payload: Blob, signal?: AbortSignal): Promise<ApiResult<Response>>;
