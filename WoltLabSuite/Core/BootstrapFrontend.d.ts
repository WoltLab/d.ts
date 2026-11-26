/**
 * Bootstraps WCF's JavaScript with additions for the frontend usage.
 *
 * @author  Alexander Ebert
 * @copyright  2001-2019 WoltLab GmbH
 * @license  GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 */
import { ShareProvider } from "./Ui/Message/Share/Providers";
import type { StyleChangerStyle } from "./Controller/Style/Changer";
interface BootstrapOptions {
    backgroundQueue: {
        url: string;
        force: boolean;
    };
    serviceWorker?: {
        publicKey: string;
        serviceWorkerJsUrl: string;
        registerUrl: string;
        notificationLastReadTime: number;
    };
    dynamicColorScheme: boolean;
    executeCronjobs: string | undefined;
    shareButtonProviders?: ShareProvider[];
    styleChanger?: StyleChangerStyle[];
    removeQuotes?: string[];
    usedQuotes?: Map<string, string[]>;
    reportEndpoint: string;
    templateVariants: string[];
}
/**
 * Bootstraps general modules and frontend exclusive ones.
 */
export declare function setup(options: BootstrapOptions): void;
export {};
