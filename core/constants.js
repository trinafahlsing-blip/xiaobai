/**
 * Based on LittleWhiteBox by biex. Original project: https://github.com/RT15548/LittleWhiteBox
 * 设定妮妮发行版的显示名称，保留既有扩展标识。
 */

export const EXT_ID = "LittleWhiteBox";
export const EXT_NAME = "妮妮绘图扩展";
export const EXT_FOLDER_ID = (() => {
    try {
        const url = new URL(import.meta.url);
        const match = url.pathname.match(/\/scripts\/extensions\/third-party\/([^/]+)\//);
        return match?.[1] ? decodeURIComponent(match[1]) : EXT_ID;
    } catch {
        return EXT_ID;
    }
})();
export const extensionFolderPath = `scripts/extensions/third-party/${EXT_FOLDER_ID}`;
