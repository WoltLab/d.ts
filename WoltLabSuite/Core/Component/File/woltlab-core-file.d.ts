import type { ApiError } from "WoltLabSuite/Core/Api/Error";
export type ThumbnailData = {
    identifier: string;
    link: string;
};
export declare class Thumbnail {
    #private;
    constructor(identifier: string, link: string);
    get identifier(): string;
    get link(): string;
}
export declare class WoltlabCoreFileElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    get fileId(): number | undefined;
    get iconName(): string | undefined;
    get previewUrl(): string | undefined;
    set previewUrl(previewUrl: string);
    get unbounded(): boolean;
    set unbounded(unbounded: boolean);
    get filename(): string | undefined;
    get fileSize(): number | undefined;
    get mimeType(): string | undefined;
    get data(): Record<string, unknown> | undefined;
    get link(): string | undefined;
    isImage(): boolean;
    /**
     * The `apiError` is missing for failures without a response from the
     * server, such as connection errors.
     */
    uploadFailed(apiError?: ApiError): void;
    /**
     * @internal
     */
    uploadAborted(): void;
    uploadCompleted(fileId: number, mimeType: string, link: string, data: Record<string, unknown>, hasThumbnails: boolean): void;
    setThumbnails(thumbnails: ThumbnailData[]): void;
    /**
     * The file exists, but its thumbnails could not be generated.
     *
     * @internal
     */
    thumbnailGenerationFailed(): void;
    /**
     * Updates the filename, file size and mime type. These can change for images
     * that are being converted to a different file format,
     *
     * @internal
     */
    updateFileData(filename: string, fileSize: number, mimeType: string): void;
    /**
     * Aborted uploads count as failed, because they did not result in a file.
     */
    isFailedUpload(): boolean;
    /**
     * @since 6.3
     */
    isAborted(): boolean;
    /**
     * Requests to stop the upload and to discard everything that has been
     * uploaded so far. The `ready` promise is rejected without an `apiError`
     * once the server has discarded the upload.
     *
     * There is no effect once `ready` has settled. An abort that comes too late
     * to stop the final chunk deletes the file afterwards. If the file cannot
     * be deleted, the upload completes regularly.
     *
     * @since 6.3
     */
    abort(): void;
    /**
     * @internal
     */
    get abortSignal(): AbortSignal;
    /**
     * The file that was handed over for upload, before any processing on the
     * client, such as resizing or cropping, changed its name, size or type.
     * Files that existed at page load have no source file.
     *
     * @since 6.3
     */
    get sourceFile(): File | undefined;
    /**
     * @internal
     */
    setSourceFile(sourceFile: File): void;
    set thumbnail(thumbnail: Thumbnail);
    get thumbnails(): Thumbnail[];
    get ready(): Promise<void>;
    get apiError(): ApiError | undefined;
}
interface WoltlabCoreFileElementEventMap {
    "file:update-data": CustomEvent<void>;
}
export interface WoltlabCoreFileElement extends HTMLElement {
    addEventListener: {
        <T extends keyof WoltlabCoreFileElementEventMap>(type: T, listener: (this: Selection, ev: WoltlabCoreFileElementEventMap[T]) => any, options?: boolean | AddEventListenerOptions): void;
    } & HTMLElement["addEventListener"];
}
export default WoltlabCoreFileElement;
