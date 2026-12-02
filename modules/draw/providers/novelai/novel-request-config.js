// Based on LittleWhiteBox by biex. Original project: https://github.com/RT15548/LittleWhiteBox
// Modified for the Nini distribution. Select the V5 API endpoint from the saved request format.
import { getNovelModelCapability, isNovelV5Model } from './novel-model-capabilities.js';
import { buildNovelV5ProbeRequest } from './novel-v5-request.js';

export function snapshotNovelRequestConfig(settings, generationConfig, defaultTimeout) {
    const timeout = Number(settings?.timeout);
    return Object.freeze({
        apiBaseUrl: String(settings?.apiBaseUrl || '').trim(),
        apiKey: String(settings?.apiKey || '').trim(),
        v5RequestFormat: settings?.v5RequestFormat,
        sendMode: settings?.sendMode === 'backend' ? 'backend' : 'frontend',
        useImageBackendJobs: settings?.useImageBackendJobs === true,
        insecureTLS: settings?.insecureTLS === true,
        timeout: Number.isFinite(timeout) && timeout > 0 ? timeout : defaultTimeout,
        overrideSize: String(generationConfig?.overrideSize ?? settings?.overrideSize ?? 'default'),
    });
}

export function resolveNovelImageTransport({ sendMode, useImageBackendJobs } = {}) {
    if (isNovelImageBackendJobEnabled({ sendMode, useImageBackendJobs })) return 'backend-job';
    return sendMode === 'backend' ? 'backend' : 'frontend';
}

export function isNovelImageBackendJobEnabled({ sendMode, useImageBackendJobs } = {}) {
    return sendMode === 'backend' && useImageBackendJobs === true;
}

const DEFAULT_IMAGE_ORIGIN = 'https://image.novelai.net';

export function resolveNovelModelTransport(model, baseUrl, v5RequestFormat) {
    const { transport } = getNovelModelCapability(model);
    return transport === 'msgpack-stream' && v5RequestFormat === 'json' && String(baseUrl || '').trim()
        ? 'image'
        : transport;
}

export function resolveNovelAIImageApi(baseUrl, transport = 'image') {
    const endpoint = transport === 'msgpack-stream' ? 'generate-image-stream' : 'generate-image';
    const raw = String(baseUrl || '').trim();
    if (!raw) return `${DEFAULT_IMAGE_ORIGIN}/ai/${endpoint}`;
    const suffixIndex = raw.search(/[?#]/);
    const path = (suffixIndex < 0 ? raw : raw.slice(0, suffixIndex)).replace(/\/+$/, '');
    const suffix = suffixIndex < 0 ? '' : raw.slice(suffixIndex);
    const resolvedPath = /\/ai\/generate-image(?:-stream)?$/i.test(path)
        ? path.replace(/\/ai\/generate-image(?:-stream)?$/i, `/ai/${endpoint}`)
        : `${path}/ai/${endpoint}`;
    return `${resolvedPath}${suffix}`;
}

export function resolveNovelAIEncodeVibeApi(baseUrl) {
    const raw = String(baseUrl || '').trim();
    if (!raw) return `${DEFAULT_IMAGE_ORIGIN}/ai/encode-vibe`;
    const suffixIndex = raw.search(/[?#]/);
    const path = (suffixIndex < 0 ? raw : raw.slice(0, suffixIndex)).replace(/\/+$/, '');
    const suffix = suffixIndex < 0 ? '' : raw.slice(suffixIndex);
    const resolvedPath = /\/ai\/encode-vibe$/i.test(path)
        ? path
        : /\/ai\/generate-image(?:-stream)?$/i.test(path)
            ? path.replace(/\/ai\/generate-image(?:-stream)?$/i, '/ai/encode-vibe')
            : `${path}/ai/encode-vibe`;
    return `${resolvedPath}${suffix}`;
}

export function resolveNovelAIBackendImageApi(baseUrl, transport = 'image', baseHref) {
    const resolved = resolveNovelAIImageApi(baseUrl, transport);
    try {
        const url = baseHref ? new URL(resolved, baseHref) : new URL(resolved);
        if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new TypeError();
        return url.href;
    } catch {
        throw new TypeError('NovelAI 后端发送需要可解析的完整 HTTP(S) 图片端点');
    }
}

export function buildNovelAIConnectionProbe(baseUrl, model, v5RequestFormat) {
    const normalizedModel = String(model || '').trim();
    const transport = resolveNovelModelTransport(normalizedModel, baseUrl, v5RequestFormat);
    const multipart = transport === 'msgpack-stream';
    return Object.freeze({
        url: resolveNovelAIImageApi(baseUrl, transport),
        transport,
        multipart,
        payload: isNovelV5Model(normalizedModel)
            ? buildNovelV5ProbeRequest(normalizedModel, multipart)
            : {
                input: 'test',
                model: 'nai-diffusion-3',
                action: 'generate',
                parameters: { width: 64, height: 64, steps: 1, n_samples: 1 },
            },
    });
}
