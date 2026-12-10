type Callback = () => void;
/**
 * Returns the scroll behavior for programmatic scrolling, scrolling instantly
 * if the user has requested to minimize non-essential motion.
 */
export declare function getScrollBehavior(): ScrollBehavior;
/**
 * Scrolls to target element, optionally invoking the provided callback once scrolling has ended.
 *
 * @param       {Element}       element         target element
 * @param       {function=}     callback        callback invoked once scrolling has ended
 */
export declare function element(element: HTMLElement, callback?: Callback, behavior?: ScrollBehavior): void;
export declare function isCurrentlyScrolling(): boolean;
export {};
