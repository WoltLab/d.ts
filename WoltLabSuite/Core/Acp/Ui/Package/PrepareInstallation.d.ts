/**
 * Prepares the installation of a package and starts it. Prompts for the
 * authentication credentials on rejection and reports conflicting packages.
 *
 * @author      Alexander Ebert
 * @copyright   2001-2026 WoltLab GmbH
 * @license     GNU Lesser General Public License <http://opensource.org/licenses/lgpl-license.php>
 */
type RedirectLocation = "license";
declare class AcpUiPackagePrepareInstallation {
    #private;
    start(identifier: string, version: string, redirectLocation?: RedirectLocation): Promise<void>;
    /**
     * Prepares the installation of several packages in a single run and starts
     * it. `packages` maps the package identifier to the version, an empty string
     * selects the newest version. Resolves with `true` once the installation has
     * been started, or with `false` if it was aborted, rejected due to a conflict
     * or there was nothing to install.
     */
    startMultiple(packages: Record<string, string>, redirectLocation?: RedirectLocation): Promise<boolean>;
}
export = AcpUiPackagePrepareInstallation;
