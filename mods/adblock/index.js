import { GRID, PIVOT, SHELF, TILES, configRead, keepShelf, keepTile, onRequest, onResponse } from '../../framework/index.js';

const blocking = () => configRead('enableAdBlock');

const EMPTY_FIELDS = new Set(['adPlacements', 'adSlots']);
const AD_RENDERERS = new Set([
    'adSlotRenderer',
    'displayAdRenderer',
    'instreamVideoAdRenderer',
    'promotedSparklesWebRenderer',
    'promotedVideoRenderer'
]);

const isAdEntry = (value) => value && typeof value === 'object'
    && (value.adClientParams?.isAd === true
        || value.command?.reelWatchEndpoint?.adClientParams?.isAd === true
        || Object.keys(value).some((key) => AD_RENDERERS.has(key)));

// Ads can appear below different response envelopes. Walk parsed JSON and remove only
// explicitly ad-labelled fields/renderers, leaving ordinary video and shelf data intact.
const stripAds = (value) => {
    if (Array.isArray(value)) {
        const kept = value.filter((entry) => !isAdEntry(entry)).map((entry) => {
            stripAds(entry);
            return entry;
        });
        value.splice.apply(value, [0, value.length].concat(kept));
        return;
    }

    if (!value || typeof value !== 'object') return;

    Object.keys(value).forEach((key) => {
        if (EMPTY_FIELDS.has(key)) value[key] = [];
        else if (key === 'playerAds') value[key] = false;
        else if (AD_RENDERERS.has(key)) delete value[key];
        else stripAds(value[key]);
    });
};

onResponse('adverts', [
    'adPlacements',
    'adSlots',
    'playerAds',
    'adSlotRenderer',
    'displayAdRenderer',
    'instreamVideoAdRenderer',
    'promotedSparklesWebRenderer',
    'promotedVideoRenderer',
    'adClientParams',
    'entries',
    'contents',
    'continuationContents',
    'items',
    'actions',
    'onResponseReceivedActions'
], (r) => {
    if (!blocking()) return;

    stripAds(r);
});

keepShelf('advert sections', [SHELF, PIVOT], (shelf) => !shelf.adSlotRenderer || !blocking());

keepTile('advert slots', [SHELF, PIVOT, TILES, GRID],
    (item) => !item.adSlotRenderer || !blocking());

// Claiming no-ad playback suppresses adverts upstream, before any response exists.
onRequest('playback context', ['playbackContext'], (value) => {
    if (!blocking()) return value;

    const context = value.playbackContext && value.playbackContext.contentPlaybackContext;
    if (!context || context.isInlinePlaybackNoAd) return value;

    return Object.assign({}, value, {
        playbackContext: Object.assign({}, value.playbackContext, {
            contentPlaybackContext: Object.assign({}, context, { isInlinePlaybackNoAd: true })
        })
    });
});
