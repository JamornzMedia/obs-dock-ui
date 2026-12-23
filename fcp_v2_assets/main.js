// fcp_v2_assets/main.js

import { VERSION, UPDATE_DATE } from './version.js?v=2.9.6.3';
import { translations } from './languages.js?v=2.9.6.3';
import { createTeamLibrary, LOGO_PREFIX, teamKey } from './team_library.js?v=2.9.6.2';
import { startUsageTracking, updateRankDisplay, getUsageData, getRank, formatUsageTime, fetchFirebaseUserData } from './usage-tracker.js';

// Update version text elements as early as possible
const versionTextEl = document.getElementById('fcp-version-text');
const updateDateTextEl = document.getElementById('fcp-update-date-text');
if (versionTextEl) versionTextEl.textContent = 'V' + VERSION;
if (updateDateTextEl) updateDateTextEl.textContent = UPDATE_DATE;
const welcomeVersionTextEl = document.getElementById('fcp-welcome-version-text');
if (welcomeVersionTextEl) {
    welcomeVersionTextEl.textContent = `Developed by JamornzMedia - Version ${VERSION} (อัพเดต: ${UPDATE_DATE})`;
}
document.title = 'FCP V' + VERSION;


// --- DOM ELEMENTS ---
const $ = id => document.getElementById(id);
const elements = [
    "nameA", "nameB", "label1", "label2", "label3", "label4", "label5",
    "logoA", "logoB", "initialsA", "initialsB",
    "scoreA", "scoreB",
    "score2Card", "score2A", "score2B", "score2APlusBtn", "score2AMinusBtn", "score2BPlusBtn", "score2BMinusBtn", "resetScore2Btn",
    "swapCard",
    "score2VisibilityCheck", "swapCardVisibilityCheck", "actionCardVisibilityCheck", "touchModeCheck",
    "actionButtonsCard", "actionButtonsGrid",
    "timerText", "halfText", "matchID",
    "colorA", "colorB", "colorA2", "colorB2",
    "countdownCheck", "languageSelector", "nameA-input", "nameB-input", "excelBtn", "loadBtn",
    "editBtnA", "okBtnA", "editBtnB", "okBtnB", "swapBtn", "swapScoreBtn", "scoreAPlusBtn", "scoreAMinusBtn",
    "scoreBPlusBtn", "scoreBMinusBtn", "resetScoreBtn", "fullResetBtn", "halfBtn", "playBtn", "pauseBtn",
    "resetToStartBtn", "editTimeBtn", "settingsBtn", "copyBtn", "helpBtn", "donateBtn",
    "toast-container", "popupOverlay", "detailsPopup", "helpPopup", "donatePopup", "detailsText",
    "welcomeSponsorPopup", "closeWelcomeBtn", "closeWelcomeSponsorBtn",
    "copyShopeeLinkBtn", "copyEasyDonateLinkBtn",
    "saveDetailsBtnTop", "closeDetailsBtnTop", "closeDetailsBtnBottom",
    "closeHelpBtn", "closeDonateBtn", "injuryTimeDisplay",
    "injuryTimePlusBtn", "injuryTimeMinusBtn", "resetToZeroBtn", "timeSettingsPopup",
    "startTimeMinutes", "startTimeSeconds", "saveTimeSettingsBtn", "saveAndUpdateTimeBtn", "closeTimeSettingsBtn",
    "timeSettingsError",    "closeChangelogBtn",
    "logoPathBtn", "logoPathPopup", "currentLogoPath", "logoPathInput", "editLogoPathBtn", "closeLogoPathBtn",
    "sourcesTableHeaders", "sourcesTableBody",
    "keybindsTable", "resetKeybindsBtn", "resetColorsBtn",
    "tagsTable",
    "actionSettingsTable",
    "logoDropZone", "clearLogoCacheBtn", "logoCacheList",
    // Logo Cache
    "logoCacheCountLabel", "labelCountInput", "maxHalvesSelect", "colorCountSelect",
    "confirmOverlay", "confirmModal", "confirmYesBtn", "confirmNoBtn",
    // V2.8.1 NEW VISIBILITY INPUTS
    "visibility_plus_minus", "visibility_reset_time", "visibility_reset_start", "visibility_edit_time", "visibility_countdown", "visibility_undo_half",
    // Online Count
    "onlineCountVal", "onlineMaxVal",
    // Logic Elements
    "injuryTimeContainer", "resetToZeroBtn", "resetToStartBtn", "editTimeBtn",
    // Customizable halves & Undo half
    "undoHalfBtn", "halfStyleSelect", "customHalfFormatInput", "customHalfFormatContainer"
].reduce((acc, id) => {
    // Safety check for optional elements
    const el = $(id);
    if (el) acc[id.replace(/-(\w)/g, (m, p1) => p1.toUpperCase())] = el;
    return acc;
}, {});


// --- STATE VARIABLES ---
let sheetData = [];
let currentLoadedMatch = null;
let currentLoadedHeaders = null;
let timer = 0, interval = null, half = '1st';
let injuryTime = 0;
let isCountdown = false;
let countdownStartTime = 2700;
let currentLang = 'th';
let logoFolderPath = 'C:/OBSAssets/logos';
// Cleans a pasted folder path: quotes from Windows "Copy as path", file:/// prefix, backslashes, trailing slash.
const cleanLogoFolderPath = (p) => {
    let v = String(p || '').trim().replace(/^["']+|["']+$/g, '').trim();
    if (/^file:/i.test(v)) {
        v = v.replace(/^file:\/*/i, '');
        try { v = decodeURIComponent(v); } catch (e) { /* keep as is */ }
    }
    return v.replace(/\\/g, '/').replace(/\/+$/, '');
};
let logoCache = {};
let dataSourceMode = 'excel';
let googleSheetUrl = '';
let googleSheetTabIndex = parseInt(localStorage.getItem('googleSheetTabIndex') || '1'); // 1-based sheet number
let jamornzTournamentUrl = '';
let jamornzRound = 'group';
let jamornzConnection = null;
let lastDockMatchId = null;
const syncedManagerMatches = new Map();
let localManagerFeedData = null;
let dockSyncTimer = null;
let currentJamornzData = null;
let dockMatchStartedAt = null;
let dockTimerStartedAt = null;
let dockTimerBaseSeconds = 0;
let userIdentity = JSON.parse(localStorage.getItem('userIdentity') || 'null');
window.userIdentity = userIdentity;

const thaiProvinces = [
    "กรุงเทพมหานคร", "กระบี่", "กาญจนบุรี", "กาฬสินธุ์", "กำแพงเพชร", "ขอนแก่น", "จันทบุรี", "ฉะเชิงเทรา", "ชลบุรี", "ชัยนาท",
    "ชัยภูมิ", "ชุมพร", "เชียงราย", "เชียงใหม่", "ตรัง", "ตราด", "ตาก", "นครนายก", "นครปฐม", "นครพนม", "นครราชสีมา",
    "นครศรีธรรมราช", "นครสวรรค์", "นนทบุรี", "นราธิวาส", "น่าน", "บึงกาฬ", "บุรีรัมย์", "ปทุมธานี", "ประจวบคีรีขันธ์",
    "ปราจีนบุรี", "ปัตตานี", "พระนครศรีอยุธยา", "พะเยา", "พังงา", "พัทลุง", "พิจิตร", "พิษณุโลก", "เพชรบุรี", "เพชรบูรณ์",
    "แพร่", "ภูเก็ต", "มหาสารคาม", "มุกดาหาร", "แม่ฮ่องสอน", "ยโสธร", "ยะลา", "ร้อยเอ็ด", "ระนอง", "ระยอง", "ราชบุรี",
    "ลพบุรี", "ลำปาง", "ลำพูน", "เลย", "ศรีสะเกษ", "สกลนคร", "สงขลา", "สตูล", "สมุทรปราการ", "สมุทรสงคราม", "สมุทรสาคร",
    "สระแก้ว", "สระบุรี", "สิงห์บุรี", "สุโขทัย", "สุพรรณบุรี", "สุราษฎร์ธานี", "สุรินทร์", "หนองคาย", "หนองบัวลำภู",
    "อ่างทอง", "อำนาจเจริญ", "อุดรธานี", "อุตรดิตถ์", "อุทัยธานี", "อุบลราชธานี"
].sort((a, b) => a.localeCompare(b, 'th'));

let masterTeamA = createDefaultTeam('A');
let masterTeamB = createDefaultTeam('B');

// V2.9.6.2: teams entered by hand (team_library.js).
const isDefaultTeamName = name => Object.values(translations).some(l => [l.teamA, l.teamB].some(d => teamKey(d) === teamKey(name)));
const isLibraryLogo = value => String(value || '').startsWith(LOGO_PREFIX);
const teamLibrary = createTeamLibrary({
    lang: () => currentLang,
    toast: (msg, type) => showToast(msg, type),
    isDefaultName: isDefaultTeamName,
    initials: name => getTeamInitials(name),
    logoSrc: file => !file || isLibraryLogo(file) ? ''
        : resolveCachedLogo(file) || `file:///${logoFolderPath}/${file}${/\.(png|jpe?g|gif|webp)$/i.test(file) ? '' : '.png'}`,
    onPick: (team, record) => pickLibraryTeam(team, record),
});
// true = another team was put in by hand over a match from jamornz.com / Tournament Manager. The score on
// the Dock then no longer belongs to that match, so nothing is sent back until a match is loaded again.
let manualMatch = false;

const TEAM_COLORS_KEY = 'teamColorMemory';
const VISIBILITY_KEY = 'cardVisibility';
const KEYBINDS_KEY = 'customKeybinds';
const ACTION_SETTINGS_KEY = 'actionButtonSettings';
const TIMER_RULES_KEY = 'timerAutoRules';
const LOGO_CACHE_KEY = 'logoDataCache';
const ACTION_BUTTON_COUNT = 6;
let maxHalves = parseInt(localStorage.getItem('maxHalves') || '2'); // Default 2



function createDefaultTeam(teamId) {
    return {
        name: translations[currentLang][`team${teamId}`],
        logoFile: '',
        color1: '#ffffff',
        color2: '#000000',
        score: 0,
        score2: 0,
    };
}

const defaultActionSettings = Array.from({ length: ACTION_BUTTON_COUNT }, (_, i) => ({
    id: `actionBtn${i + 1}`,
    name: `Action ${i + 1}`,
    backgroundColor: (i % 3 === 0) ? '#22c55e' : (i % 3 === 1 ? '#f97316' : '#3b82f6'),
    height: 35,
    targetSource: '',
    targetScene: '',
    actionType: 'Toggle',
    playGroupAction: 'Toggle',
    playGroupName: '',
    internalState: false,
}));


function debounce(func, wait) {
    let timeout;
    return function (...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}


// --- OBS ---
const obs = new OBSWebSocket();
// V2.9.5.8: PlayScore plugin (native OBS graphics). Every value the Dock sends to OBS is also
// pushed to the plugin's data store through the obs-websocket vendor request "SetData".
// Changed keys are batched; if the plugin is missing the push pauses for 30 s and then
// resends the whole state.
const playScoreAll = {};
const playScoreLast = {};
const playScorePending = {};
let playScoreTimer = null;
let playScorePausedUntil = 0;
let playScoreNeedsFull = false;
const flushPlayScore = () => {
    playScoreTimer = null;
    const wait = playScorePausedUntil - Date.now();
    if (wait > 0) { playScoreTimer = setTimeout(flushPlayScore, wait); return; }
    const batch = playScoreNeedsFull ? { ...playScoreAll } : { ...playScorePending };
    Object.keys(playScorePending).forEach(k => delete playScorePending[k]);
    if (!Object.keys(batch).length) return;
    obs.call('CallVendorRequest', { vendorName: 'PlayScore', requestType: 'SetData', requestData: { data: batch } })
        .then(() => { Object.assign(playScoreLast, batch); playScoreNeedsFull = false; })
        .catch(() => { playScorePausedUntil = Date.now() + 30000; playScoreNeedsFull = true; });
};
const pushPlayScore = (data) => {
    for (const [key, value] of Object.entries(data || {})) {
        const text = value == null ? '' : String(value);
        playScoreAll[key] = text;
        if (playScoreLast[key] !== text) playScorePending[key] = text;
    }
    if (!playScoreTimer && (Object.keys(playScorePending).length || playScoreNeedsFull)) playScoreTimer = setTimeout(flushPlayScore, 120);
};
window.pushPlayScore = pushPlayScore;
// Logos for the plugin: local files are sent as file paths, web/WebP logos as PNG data URLs
// (Qt decodes PNG everywhere; WebP support depends on the OBS build).
const playScoreLogoCache = new Map();
const pushPlayScoreLogo = (key, src) => {
    if (!src) return pushPlayScore({ [key]: '' });
    if (/^file:/i.test(src) || /^data:image\/png/i.test(src)) return pushPlayScore({ [key]: src });
    if (playScoreLogoCache.has(src)) return pushPlayScore({ [key]: playScoreLogoCache.get(src) });
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
        try {
            const scale = Math.min(1, 400 / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            const png = canvas.toDataURL('image/png');
            playScoreLogoCache.set(src, png);
            pushPlayScore({ [key]: png });
        } catch (e) { /* cross-origin image without CORS: the plugin keeps the mirrored logo */ }
    };
    img.src = src;
};
const setText = (source, text) => {
    pushPlayScore({ [source]: text });
    return obs.call('SetInputSettings', { inputName: source, inputSettings: { text: String(text) } }).catch(err => { });
};
const IMAGE_UPDATE_DELAY_MS = 250;
const lastQueuedImagePath = new Map();
const lastAppliedImagePath = new Map();
let imageUpdateQueue = Promise.resolve();

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

const setImage = (sourceName, filename) => {
    const normalizedFilename = filename == null ? '' : String(filename).trim();
    if (/^(\/api\/|https?:\/\/|data:|blob:)/i.test(normalizedFilename)) {
        console.warn(`[OBS Image] Skipped unsupported logo value for ${sourceName}:`, normalizedFilename);
        return Promise.resolve(false);
    }

    const hasExt = /\.(png|jpe?g|gif|webp)$/i.test(normalizedFilename);
    // A full path (e.g. a logo written from the Dock cache) is used as is.
    const isAbsolutePath = /^([a-z]:[\\/]|\/)/i.test(normalizedFilename);
    const filePath = !normalizedFilename
        ? ''
        : isAbsolutePath
            ? normalizedFilename.replace(/\\/g, '/')
            : `${logoFolderPath}/${normalizedFilename}${hasExt ? '' : '.png'}`;

    if (lastQueuedImagePath.get(sourceName) === filePath) {
        console.debug(`[OBS Image] Skipped unchanged path for ${sourceName}:`, filePath);
        return imageUpdateQueue;
    }

    lastQueuedImagePath.set(sourceName, filePath);
    imageUpdateQueue = imageUpdateQueue
        .then(async () => {
            if (lastAppliedImagePath.get(sourceName) === filePath) return false;

            console.info(`[OBS Image] Updating ${sourceName}:`, filePath || '(empty)');
            await obs.call('SetInputSettings', {
                inputName: sourceName,
                inputSettings: { file: filePath }
            });
            lastAppliedImagePath.set(sourceName, filePath);
            await wait(IMAGE_UPDATE_DELAY_MS);
            return true;
        })
        .catch(err => {
            lastQueuedImagePath.delete(sourceName);
            console.error(`[OBS Image] Failed to update ${sourceName}:`, filePath, err);
            return false;
        });

    return imageUpdateQueue;
};
const setSourceColor = (sourceName, hexColor) => {
    pushPlayScore({ [sourceName]: hexColor });
    const hexToObsColor = (hex) => {
        const cleanHex = hex.substring(1);
        const r = cleanHex.substring(0, 2);
        const g = cleanHex.substring(2, 4);
        const b = cleanHex.substring(4, 6);
        return parseInt("FF" + b + g + r, 16);
    };
    obs.call('SetInputSettings', { inputName: sourceName, inputSettings: { color: hexToObsColor(hexColor) } }).catch(err => { });
};

const isAllScenesTarget = targetScene => ['*', 'all', 'all scenes'].includes((targetScene || '').trim().toLowerCase());

const findSourceSceneItems = async (sourceName, targetScene = '') => {
    let sceneNames;
    if (isAllScenesTarget(targetScene)) {
        const { scenes } = await obs.call('GetSceneList');
        sceneNames = scenes.map(scene => scene.sceneName);
    } else if ((targetScene || '').trim()) {
        sceneNames = [targetScene.trim()];
    } else {
        const current = await obs.call('GetCurrentProgramScene');
        sceneNames = [current.currentProgramSceneName];
    }

    const items = await Promise.all(sceneNames.map(async sceneName => {
        try {
            const item = await obs.call('GetSceneItemId', { sceneName, sourceName });
            return { sceneName, sceneItemId: item.sceneItemId };
        } catch (_) {
            return null;
        }
    }));
    return items.filter(Boolean);
};

const getSourceVisibility = async (sourceName, targetScene = '') => {
    const items = await findSourceSceneItems(sourceName, targetScene);
    if (!items.length) throw new Error(`Source '${sourceName}' was not found in the target scene(s).`);
    const first = items[0];
    const state = await obs.call('GetSceneItemEnabled', first);
    return state.sceneItemEnabled;
};

const setSourceVisibility = async (sourceName, visible, targetScene = '') => {
    try {
        const items = await findSourceSceneItems(sourceName, targetScene);
        if (!items.length) throw new Error(`Source '${sourceName}' was not found in the target scene(s).`);
        // Send every request together so matching Groups begin their own child
        // Show/Hide transitions at effectively the same time in every scene.
        await Promise.all(items.map(item => obs.call('SetSceneItemEnabled', {
            ...item,
            sceneItemEnabled: visible
        })));
        return items;
    } catch (err) {
        showToast(`${translations[currentLang].toastActionControlFailed} ${sourceName} (${err.code || err.error || err.message})`, 'error');
        throw err;
    }
};


// --- UI & Language ---
const showToast = (message, type = 'info') => {
    elements.toastContainer.innerHTML = ''; // Clear previous toasts
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    elements.toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
};

// --- V2.9.2: Settings Tab Switching ---
const switchSettingsTab = (tabName) => {
    if (!tabName) return;
    document.querySelectorAll('.settings-tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.settings-tab-btn').forEach(el => el.classList.remove('active'));
    const targetPanel = document.getElementById(tabName);
    if (!targetPanel) return;
    targetPanel.classList.add('active');
    const targetBtn = document.querySelector(`.settings-tab-btn[data-tab="${tabName}"]`);
    if (targetBtn) {
        targetBtn.classList.add('active');
        targetBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    localStorage.setItem('activeSettingsTab', tabName);
};

// --- V2.9.2: Confirm Reset Dialog ---
const showConfirmReset = () => {
    if (elements.confirmOverlay) elements.confirmOverlay.style.display = 'block';
    if (elements.confirmModal) elements.confirmModal.style.display = 'block';
};

const hideConfirmReset = () => {
    if (elements.confirmOverlay) elements.confirmOverlay.style.display = 'none';
    if (elements.confirmModal) elements.confirmModal.style.display = 'none';
};

// --- V2.9.2: Color Count ---
const applyColorCount = () => {
    const count = parseInt(localStorage.getItem('colorCount') || '2');
    document.querySelectorAll('.color-picker-2').forEach(el => {
        if (count === 1) el.classList.add('color-picker-hidden');
        else el.classList.remove('color-picker-hidden');
    });
    if (elements.colorCountSelect) elements.colorCountSelect.value = count;
};

// --- V2.9.2: OBS Source Creation ---
const OBS_INPUT_KIND_MAP = {
    'Color Source': 'color_source_v3',
    'Image Source': 'image_source',
    'Text (GDI+)': 'text_gdiplus_v3',
};

const createObsSource = async (sourceName, sourceType, btnEl) => {
    const inputKind = OBS_INPUT_KIND_MAP[sourceType];
    if (!inputKind) {
        showToast(`Unknown source type: ${sourceType}`, 'error');
        return false;
    }
    try {
        const sceneData = await obs.call('GetCurrentProgramScene');
        const sceneName = sceneData.currentProgramSceneName;

        // Settings: If text source, set 'text' to sourceName so it's not empty
        const settings = {};
        if (inputKind === 'text_gdiplus_v3' || inputKind === 'text_gdiplus_v2') {
            if (sourceName === 'LabelAll' || sourceName === 'label_all') {
                settings.text = (typeof formatLabelAllText === 'function' ? formatLabelAllText() : '') || 'LabelAll';
            } else {
                settings.text = sourceName;
            }
        }

        const response = await obs.call('CreateInput', {
            sceneName: sceneName,
            inputName: sourceName,
            inputKind: inputKind,
            inputSettings: settings,
            sceneItemEnabled: true
        });

        // V2.9.2: Set Transform to Scale to inner bounds
        // OBS WebSocket v5 returns sceneItemId in response
        if (response && response.sceneItemId) {
            await obs.call('SetSceneItemTransform', {
                sceneName: sceneName,
                sceneItemId: response.sceneItemId,
                sceneItemTransform: {
                    boundsType: 'OBS_BOUNDS_SCALE_INNER',
                    boundsWidth: 400, // Default width
                    boundsHeight: 100 // Default height
                }
            });
        }

        showToast(`✅ Created: ${sourceName}`, 'success');
        if (btnEl) {
            btnEl.innerHTML = '<i class="fas fa-check"></i>';
            btnEl.disabled = true;
            btnEl.classList.remove('btn-success');
            btnEl.classList.add('btn-secondary');
        }
        return true;
    } catch (err) {
        const errMsg = err.message || err.code || String(err);
        if (errMsg.includes('already exists') || (err.code === 601)) {
            showToast(`⚠️ ${sourceName} already exists`, 'info');
            if (btnEl) {
                btnEl.innerHTML = '<i class="fas fa-check"></i>';
                btnEl.disabled = true;
                btnEl.classList.remove('btn-success');
                btnEl.classList.add('btn-secondary');
            }
            return true;
        }
        showToast(`❌ Failed: ${sourceName} (${errMsg})`, 'error');
        return false;
    }
};

const createAllObsSources = async (btnEl) => {
    const trans = translations[currentLang] || translations.en;
    const sources = trans.sourcesList || [];
    if (btnEl) {
        btnEl.disabled = true;
        btnEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...';
    }
    let failed = 0;
    for (const item of sources) {
        const rowBtn = document.getElementById(`create-src-${item.code}`);
        const result = await createObsSource(item.code, item.type, rowBtn);
        if (!result) failed++;
    }
    if (btnEl) {
        btnEl.disabled = false;
        btnEl.innerHTML = `<i class="fas fa-plus-circle"></i> <span data-lang="createObsSources">${trans.createObsSources}</span>`;
    }
    if (failed === 0) {
        showToast(trans.toastSourcesCreated, 'success');
    } else {
        showToast(trans.toastSourcesFailed, 'error');
    }
};

const openPopup = (popup) => {
    elements.popupOverlay.style.display = 'block';
    popup.style.display = 'block';
};

const closeAllPopups = () => {
    elements.popupOverlay.style.display = 'none';
    elements.detailsPopup.style.display = 'none';
    elements.helpPopup.style.display = 'none';
    elements.donatePopup.style.display = 'none';
    elements.timeSettingsPopup.style.display = 'none';
    const changelogPopup = document.getElementById('changelogPopup');
    if (changelogPopup) changelogPopup.style.display = 'none';
    elements.logoPathPopup.style.display = 'none';
    elements.timeSettingsError.style.display = 'none';
    elements.welcomeSponsorPopup.style.display = 'none';
    // Online Users popup
    const onlinePopup = document.getElementById('onlineUsersPopup');
    if (onlinePopup) onlinePopup.style.display = 'none';
    // Mobile Control popup
    if (document.getElementById('mobileControlPopup')) document.getElementById('mobileControlPopup').style.display = 'none';
    // V2.9.2 Confirm dialog
    hideConfirmReset();
};

const showWelcomePopup = () => {
    if (elements.welcomeSponsorPopup && elements.popupOverlay) {
        elements.popupOverlay.style.display = 'block';
        elements.welcomeSponsorPopup.style.display = 'block';
        const defaultButton = document.getElementById('defaultOpen');
        if (defaultButton) {
            if (typeof openWelcomeTab === 'function') {
                openWelcomeTab({ currentTarget: defaultButton }, 'ShopeeTab');
            } else {
                defaultButton.click();
                document.getElementById('ShopeeTab').style.display = 'block';
            }
        }
    }
};

const closeWelcomePopup = () => {
    if (elements.welcomeSponsorPopup && elements.popupOverlay) {
        elements.welcomeSponsorPopup.style.display = 'none';
        elements.popupOverlay.style.display = 'none';
    }
};

const copyLink = (link) => {
    navigator.clipboard.writeText(link).then(() => {
        showToast(translations[currentLang].toastCopied, 'success');
    }).catch(err => {
        showToast(translations[currentLang].toastCopyFailed, 'error');
    });
}

const copySourceName = (sourceName) => {
    navigator.clipboard.writeText(sourceName.trim()).then(() => {
        showToast(`${translations[currentLang].toastCopiedSourceName} ${sourceName}`, 'info');
    }).catch(err => {
        showToast(translations[currentLang].toastCopyFailed, 'error');
    });
}

const copyTag = (tagCode) => {
    const cleanTag = tagCode.replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    navigator.clipboard.writeText(cleanTag).then(() => {
        showToast(`${translations[currentLang].toastCopied} Tag: ${tagCode}`, 'info');
    }).catch(err => {
        showToast(translations[currentLang].toastCopyFailed, 'error');
    });
}

const populateHelpTable = (lang) => {
    const trans = translations[lang] || translations.en;
    const sources = trans.sourcesList || [];
    const headers = trans.sourcesTableHeaders || ["Source Name", "Source Type", "Details"];
    elements.sourcesTableHeaders.innerHTML = `
        <th>${headers[0]}</th>
        <th>${headers[1]}</th>
        <th>${headers[2]}</th>
        <th></th>
    `;
    elements.sourcesTableBody.innerHTML = '';
    sources.forEach(item => {
        const row = elements.sourcesTableBody.insertRow();

        // V2.9.2: Styling for Score vs Score2
        if (item.code.startsWith('score2')) {
            row.style.backgroundColor = 'rgba(255, 99, 71, 0.15)'; // Reddish tint for Secondary
        } else if (item.code.startsWith('score')) {
            row.style.backgroundColor = 'rgba(144, 238, 144, 0.15)'; // Greenish tint for Main
        }

        const nameCell = row.insertCell();
        nameCell.textContent = item.code;
        nameCell.onclick = () => copySourceName(item.code);
        row.insertCell().textContent = item.type;
        row.insertCell().innerHTML = item.desc.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // V2.9.2: Create button per source
        const actionCell = row.insertCell();
        const createBtn = document.createElement('button');
        createBtn.id = `create-src-${item.code}`;
        createBtn.className = 'btn-success btn-create-source';
        createBtn.innerHTML = '<i class="fas fa-plus"></i>';
        createBtn.title = `Create ${item.code}`;
        createBtn.onclick = () => createObsSource(item.code, item.type, createBtn);
        actionCell.appendChild(createBtn);
    });
};

const populateTagsTable = (lang) => {
    const trans = translations[lang] || translations.en;
    const tags = trans.tagsList || [];
    const thead = `<thead><tr><th>Tag</th><th>${trans.detailsTitle}</th></tr></thead>`;
    let tbody = '<tbody>';

    // Show all tags
    tags.forEach(item => {
        tbody += `
        <tr>
            <td onclick="copyTag('${item.code}')">${item.code}</td>
            <td>${item.desc}</td>
        </tr>
    `;
    });
    tbody += '</tbody>';
    elements.tagsTable.innerHTML = thead + tbody;
};

const populateLabelAllTagsTable = (lang) => {
    const trans = translations[lang] || translations.en;
    const tags = trans.tagsList || [];
    const table = document.getElementById('labelAllTagsTable');
    if (!table) return;
    const thead = `<thead><tr><th style="width:38%;">Tag</th><th>${trans.detailsTitle || 'รายละเอียด'}</th></tr></thead>`;
    let tbody = '<tbody>';
    tags.forEach(item => {
        const cleanTag = item.code.replace(/&lt;/g, '<').replace(/&gt;/g, '>');
        tbody += `
        <tr>
            <td style="cursor:pointer;color:#38bdf8;font-weight:600;" onclick="insertLabelAllTag('${cleanTag}')" title="คลิกเพื่อแทรก Tag ลงในแพทเทิร์น LabelAll">${item.code}</td>
            <td>${item.desc}</td>
        </tr>
    `;
    });
    tbody += '</tbody>';
    table.innerHTML = thead + tbody;
}

// --- KEYBINDS LOGIC ---
const formatKey = (keyString) => {
    if (!keyString) return '';
    return keyString.replace(/CONTROL/g, 'Ctrl').replace(/ALT/g, 'Alt').replace(/SHIFT/g, 'Shift').replace(/ /g, 'SPACE');
};

const captureKeyInput = (e, inputElement, saveButton) => {
    e.preventDefault();
    if (e.repeat) return;
    const modifiers = [];
    if (e.ctrlKey) modifiers.push('Ctrl');
    if (e.altKey) modifiers.push('Alt');
    if (e.shiftKey) modifiers.push('Shift');
    
    let key = e.key;
    if (key === ' ') {
        key = 'SPACE';
    } else if (key === 'Control' || key === 'Alt' || key === 'Shift' || key === 'Meta') {
        key = '';
    } else {
        // Normalize using layout-independent code if it is a standard Key or Digit
        if (e.code && e.code.startsWith('Key')) {
            key = e.code.slice(3).toUpperCase();
        } else if (e.code && e.code.startsWith('Digit')) {
            key = e.code.slice(5);
        } else {
            key = key.toUpperCase();
        }
    }
    
    const finalKey = [...modifiers, key].filter(k => k).join('+');
    inputElement.value = finalKey;
    saveButton.style.display = 'inline-flex';
}

const toggleKeybindEditMode = (id, enable) => {
    const inputElement = $(`keybind-input-${id}`);
    const editButton = $(`keybind-edit-${id}`);
    const saveButton = $(`keybind-save-${id}`);
    const clearButton = $(`keybind-clear-${id}`); // NEW

    if (!inputElement || !editButton || !saveButton) return;

    if (enable) {
        inputElement.disabled = false;
        editButton.style.display = 'none';
        if (clearButton) clearButton.style.display = 'none'; // Hide Clear when editing
        saveButton.style.display = 'inline-flex';
        inputElement.focus();
        inputElement.onkeydown = null;
        inputElement.onblur = null;
        inputElement.onkeydown = (e) => captureKeyInput(e, inputElement, saveButton);
        inputElement.onblur = () => {
            setTimeout(() => {
                if (document.activeElement !== saveButton) {
                    if (inputElement.disabled === false) {
                        inputElement.disabled = true;
                        editButton.style.display = 'inline-flex';
                        if (clearButton) clearButton.style.display = 'inline-flex';
                        saveButton.style.display = 'none';
                        inputElement.onkeydown = null;
                        // Revert to saved if cancelled? Optional.
                    }
                }
            }, 50);
        };
    } else {
        inputElement.disabled = true;
        editButton.style.display = 'inline-flex';
        if (clearButton) clearButton.style.display = 'inline-flex';
        saveButton.style.display = 'none';
        inputElement.onkeydown = null;
    }
}

const saveKeybind = (id) => {
    const inputElement = $(`keybind-input-${id}`);
    const keyString = inputElement.value.trim().toUpperCase();
    const rawKeyString = keyString.replace(/CTRL/g, 'CONTROL').replace(/ALT/g, 'ALT').replace(/SHIFT/g, 'SHIFT');

    const savedKeybinds = JSON.parse(localStorage.getItem(KEYBINDS_KEY) || '{}');
    savedKeybinds[id] = rawKeyString;
    localStorage.setItem(KEYBINDS_KEY, JSON.stringify(savedKeybinds));
    showToast(translations[currentLang].toastKeybindsSaved, 'success');
}

// NEW FUNCTION: Clear Keybind
const clearKeybind = (id) => {
    const savedKeybinds = JSON.parse(localStorage.getItem(KEYBINDS_KEY) || '{}');
    savedKeybinds[id] = ""; // Save as empty string to override default
    localStorage.setItem(KEYBINDS_KEY, JSON.stringify(savedKeybinds));

    // Update UI
    const inputElement = $(`keybind-input-${id}`);
    if (inputElement) inputElement.value = "";

    showToast(translations[currentLang].toastSaved, 'info');
}

const populateKeybindsTable = (lang) => {
    const trans = translations[lang] || translations.en;
    const filteredKeybindsList = trans.keybindsList.filter(item => !item.id.startsWith('actionBtn'));
    const savedKeybinds = JSON.parse(localStorage.getItem(KEYBINDS_KEY) || '{}');
    const tbody = elements.keybindsTable.querySelector('tbody');
    tbody.innerHTML = '';

    filteredKeybindsList.forEach(item => {
        // If saved is "", use "", otherwise use saved or default
        let rawKey;
        if (savedKeybinds[item.id] !== undefined) {
            rawKey = savedKeybinds[item.id];
        } else {
            rawKey = item.default;
        }

        const formattedKey = formatKey(rawKey);

        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${item.label}</td>
            <td>
                <input type="text" id="keybind-input-${item.id}" value="${formattedKey}" disabled>
            </td>
            <td>
                <div class="action-buttons">
                    <button id="keybind-edit-${item.id}" class="btn-secondary" title="${trans.edit}"><i class="fas fa-pencil-alt"></i></button>
                    <button id="keybind-clear-${item.id}" class="btn-danger" title="${trans.clear}"><i class="fas fa-trash"></i></button>
                    <button id="keybind-save-${item.id}" class="btn-success" title="${trans.save}" style="display: none;"><i class="fas fa-save"></i></button>
                </div>
            </td>
        `;
        $(`keybind-edit-${item.id}`).onclick = () => toggleKeybindEditMode(item.id, true);
        $(`keybind-clear-${item.id}`).onclick = () => clearKeybind(item.id); // Attach Clear Event
        $(`keybind-save-${item.id}`).onclick = () => {
            saveKeybind(item.id);
            toggleKeybindEditMode(item.id, false);
        };
    });
}

const toggleActionEditMode = (index, enable) => {
    const id = `actionBtn${index}`;
    const nameInput = $(`action-name-${index}`);
    const heightInput = $(`action-height-${index}`);
    const sourceInput = $(`action-source-input-${index}`);
    const sceneInput = $(`action-scene-input-${index}`);
    const actionSelect = $(`action-type-${index}`);
    const playGroupActionSelect = $(`action-playgroup-action-${index}`);
    const editButton = $(`action-edit-${index}`);
    const saveButton = $(`action-save-${index}`);
    $(`action-auto-${index}`).disabled = !enable;

    if (enable) {
        nameInput.disabled = false;
        heightInput.disabled = false;
        actionSelect.disabled = false;
        updateActionSettingsRowType(index, true);
        editButton.style.display = 'none';
        saveButton.style.display = 'inline-flex';
        nameInput.focus();
    } else {
        nameInput.disabled = true;
        heightInput.disabled = true;
        sourceInput.disabled = true;
        sceneInput.disabled = true;
        actionSelect.disabled = true;
        playGroupActionSelect.disabled = true;
        $(`action-playgroup-name-${index}`).disabled = true;
        editButton.style.display = 'inline-flex';
        saveButton.style.display = 'none';
    }
}

const updateActionSettingsRowType = (index, editing) => {
    const sourceInput = $(`action-source-input-${index}`);
    const sceneInput = $(`action-scene-input-${index}`);
    const actionSelect = $(`action-type-${index}`);
    const playGroupActionSelect = $(`action-playgroup-action-${index}`);
    const isPlayScore = actionSelect.value === 'PlayScore';
    const isPlugin = actionSelect.value === 'PlayGroup' || isPlayScore;
    const trans = translations[currentLang] || translations.en;
    const targetInput = $(`action-playgroup-name-${index}`);
    targetInput.setAttribute('list', isPlayScore ? 'playscore-graphics-list' : 'playgroup-groups-list');
    targetInput.placeholder = isPlayScore ? trans.actionSettingsPlayScoreGraphicPlaceholder : trans.actionSettingsPlayGroupNamePlaceholder;

    sourceInput.disabled = !editing || isPlugin;
    sceneInput.disabled = !editing || isPlugin;
    playGroupActionSelect.disabled = !editing || !isPlugin;
    targetInput.disabled = !editing || !isPlugin;
    if (editing && isPlayScore) refreshPlayScoreGraphics();
    else if (editing && isPlugin) refreshPlayGroupGroups();
    sourceInput.closest('td').classList.toggle('action-setting-inactive', isPlugin);
    sceneInput.closest('td').classList.toggle('action-setting-inactive', isPlugin);
    playGroupActionSelect.closest('td').classList.toggle('action-setting-inactive', !isPlugin);
};

const saveActionSettingsRow = (index) => {
    const settings = loadActionSettings().map((setting, i) => {
        const idx = i + 1;
        const nameInput = $(`action-name-${idx}`);
        const colorInput = $(`action-color-${idx}`);
        const heightInput = $(`action-height-${idx}`);
        const sourceInput = $(`action-source-input-${idx}`);
        const sceneInput = $(`action-scene-input-${idx}`);
        const actionSelect = $(`action-type-${idx}`);
        const playGroupActionSelect = $(`action-playgroup-action-${idx}`);

        return {
            ...setting,
            name: nameInput.value,
            backgroundColor: colorInput.value,
            height: Math.max(25, Math.min(100, parseInt(heightInput.value) || 35)),
            targetSource: sourceInput.value.trim(),
            targetScene: sceneInput.value.trim(),
            actionType: actionSelect.value,
            playGroupAction: playGroupActionSelect.value,
            playGroupName: $(`action-playgroup-name-${idx}`).value.trim(),
            autoSeconds: normalizeAutoSeconds($(`action-auto-${idx}`).value),
        };
    });
    localStorage.setItem(ACTION_SETTINGS_KEY, JSON.stringify(settings));
    renderActionButtons();
    toggleActionEditMode(index, false);
    showToast(translations[currentLang].toastActionSaved, 'success');
}

// Blank = off. A number = press this Action when the countdown reaches that many seconds left.
const normalizeAutoSeconds = (value) => {
    if (value === '' || value === null || value === undefined) return null;
    const seconds = parseInt(value, 10);
    return Number.isNaN(seconds) || seconds < 0 ? null : Math.min(seconds, 86400);
};

const loadActionSettings = () => {
    const savedSettings = JSON.parse(localStorage.getItem(ACTION_SETTINGS_KEY));
    if (Array.isArray(savedSettings) && savedSettings.length >= ACTION_BUTTON_COUNT) {
        return savedSettings.map((setting, i) => ({
            ...(defaultActionSettings[i] || { id: `actionBtn${i + 1}`, name: `Action ${i + 1}`, backgroundColor: '#3b82f6', height: 35, internalState: false }),
            ...setting,
            targetSource: setting.targetSource || '',
            targetScene: setting.targetScene || '',
            actionType: setting.actionType || 'Toggle',
            playGroupAction: setting.playGroupAction || 'Toggle',
            playGroupName: setting.playGroupName || '',
            autoSeconds: normalizeAutoSeconds(setting.autoSeconds)
        }));
    }
    return defaultActionSettings.map(setting => ({ ...setting }));
}

const addActionButton = () => {
    const settings = loadActionSettings();
    const index = settings.length + 1;
    settings.push({ id: `actionBtn${index}`, name: `Action ${index}`, backgroundColor: '#3b82f6', height: 35, targetSource: '', targetScene: '', actionType: 'Toggle', playGroupAction: 'Toggle', playGroupName: '', internalState: false });
    localStorage.setItem(ACTION_SETTINGS_KEY, JSON.stringify(settings));
    renderActionButtons();
    populateActionSettingsTable(currentLang);
};

const deleteActionButton = (index) => {
    if (index <= ACTION_BUTTON_COUNT) return;
    const settings = loadActionSettings();
    settings.splice(index - 1, 1);
    settings.forEach((setting, i) => { setting.id = `actionBtn${i + 1}`; });
    localStorage.setItem(ACTION_SETTINGS_KEY, JSON.stringify(settings));
    renderActionButtons();
    populateActionSettingsTable(currentLang);
};

// What pressing an Action button does. The countdown automation calls this too.
const runActionSetting = async (setting) => {
    const targetSource = setting.targetSource;
    const targetScene = setting.targetScene || '';
    const actionType = setting.actionType;

    if (actionType === 'PlayGroup') {
        try {
            await runPlayGroupAction(setting.playGroupAction, setting.playGroupName);
            showToast(playGroupToastText(setting.playGroupAction, setting.playGroupName), 'success');
        } catch (err) {
            showToast(err.message, 'error');
        }
        return;
    }
    if (actionType === 'PlayScore') {
        try {
            const done = await runPlayScoreAction(setting.playGroupAction, setting.playGroupName);
            showToast(`PlayScore ${done}${setting.playGroupName ? ` → ${setting.playGroupName}` : ''}`, 'success');
        } catch (err) {
            showToast(err.message, 'error');
        }
        return;
    }
    if (!targetSource) {
        return showToast('Source Name is missing.', 'error');
    }
    let newState = null;
    if (actionType === 'Show') {
        newState = true;
    } else if (actionType === 'Hide') {
        newState = false;
    } else if (actionType === 'Toggle') {
        try {
            newState = !(await getSourceVisibility(targetSource, targetScene));
        } catch (err) {
            showToast(`${translations[currentLang].toastActionControlFailed} ${targetSource} (${err.message})`, 'error');
            return;
        }
    }

    if (newState !== null) {
        setSourceVisibility(targetSource, newState, targetScene)
            .then(() => {
                if (actionType === 'Toggle') {
                    setting.internalState = newState;
                }
                showToast(`Source '${targetSource}' set to ${newState ? 'Show' : 'Hide'}`, 'success');
            })
            .catch(() => { });
    }
};

// Called once for each second the countdown drops, so an Action fires one time per run.
const runCountdownActions = (secondsLeft) => {
    loadActionSettings()
        .filter(setting => setting.autoSeconds === secondsLeft)
        .forEach(setting => runActionSetting(setting));
    loadTimerRules()
        .filter(rule => rule.seconds === secondsLeft)
        .forEach(rule => runActionSetting(timerRuleToAction(rule)));
};

// Time settings > Automatic: when the countdown reaches a number of seconds, do what an Action button does.
// Rule: { seconds, target: "PlayScore" | "PlayGroup" | "Source", action: "Hide" | "Show" | "Toggle", name }
const TIMER_RULE_TARGETS = ['PlayScore', 'PlayGroup', 'Source'];
const TIMER_RULE_ACTIONS = ['Hide', 'Show', 'Toggle'];

const loadTimerRules = () => {
    let saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(TIMER_RULES_KEY));
    } catch {
        saved = null;
    }
    if (!Array.isArray(saved)) return [];
    return saved.map(rule => ({
        seconds: normalizeAutoSeconds(rule?.seconds),
        target: TIMER_RULE_TARGETS.includes(rule?.target) ? rule.target : 'PlayScore',
        action: TIMER_RULE_ACTIONS.includes(rule?.action) ? rule.action : 'Hide',
        name: String(rule?.name || '')
    }));
};

const saveTimerRules = (rules) => {
    localStorage.setItem(TIMER_RULES_KEY, JSON.stringify(rules));
};

// Uses the same code as pressing an Action button.
const timerRuleToAction = (rule) => {
    if (rule.target === 'Source') {
        return { actionType: rule.action, targetSource: rule.name.trim(), targetScene: '' };
    }
    return { actionType: rule.target, playGroupAction: rule.action, playGroupName: rule.name };
};

const renderTimerRules = () => {
    const container = document.getElementById('timerRulesList');
    if (!container) return;
    const trans = translations[currentLang] || translations.en;
    const rules = loadTimerRules();
    container.innerHTML = '';

    const select = (options, value, label) => {
        const element = document.createElement('select');
        element.setAttribute('aria-label', label);
        options.forEach(option => {
            const item = document.createElement('option');
            item.value = option;
            item.textContent = option === 'Source' ? trans.timerRuleSource : option;
            element.appendChild(item);
        });
        element.value = value;
        return element;
    };

    rules.forEach((rule, index) => {
        const row = document.createElement('div');
        row.className = 'timer-rule-row';

        const seconds = document.createElement('input');
        seconds.type = 'number';
        seconds.min = '0';
        seconds.max = '86400';
        seconds.value = rule.seconds ?? '';
        seconds.className = 'timer-rule-seconds';
        seconds.setAttribute('aria-label', trans.timerRuleSeconds);
        const unit = document.createElement('span');
        unit.textContent = trans.timerRuleSeconds;

        const target = select(TIMER_RULE_TARGETS, rule.target, trans.timerRuleTarget);
        const action = select(TIMER_RULE_ACTIONS, rule.action, trans.timerRuleAction);

        const name = document.createElement('input');
        name.type = 'text';
        name.value = rule.name;
        name.className = 'timer-rule-name';
        const applyNameField = () => {
            const isPlayScore = target.value === 'PlayScore';
            name.style.display = isPlayScore ? 'none' : '';
            name.placeholder = target.value === 'Source' ? trans.timerRuleSourceName : trans.timerRuleGroupName;
            name.setAttribute('aria-label', name.placeholder);
            if (target.value === 'PlayGroup') name.setAttribute('list', 'playgroup-groups-list');
            else name.removeAttribute('list');
        };
        applyNameField();

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'btn-danger';
        remove.title = trans.timerRuleDelete;
        remove.setAttribute('aria-label', trans.timerRuleDelete);
        remove.innerHTML = '<i class="fas fa-trash"></i>';
        remove.addEventListener('click', () => {
            const current = loadTimerRules();
            current.splice(index, 1);
            saveTimerRules(current);
            renderTimerRules();
        });

        // Each change is saved at once, so closing the window never loses a rule.
        const save = () => {
            applyNameField();
            const current = loadTimerRules();
            current[index] = {
                seconds: normalizeAutoSeconds(seconds.value),
                target: target.value,
                action: action.value,
                name: name.value
            };
            saveTimerRules(current);
        };
        [seconds, target, action, name].forEach(field => field.addEventListener('change', save));

        row.append(seconds, unit, target, action, name, remove);
        container.appendChild(row);
    });
};

const addTimerRule = () => {
    const rules = loadTimerRules();
    rules.push({ seconds: 10, target: 'PlayScore', action: 'Hide', name: '' });
    saveTimerRules(rules);
    renderTimerRules();
};

const renderActionButtons = () => {
    const settings = loadActionSettings();

    elements.actionButtonsGrid.innerHTML = '';

    settings.forEach((setting, i) => {
        const button = document.createElement('button');
        button.id = setting.id;
        button.textContent = setting.name;
        button.style.backgroundColor = setting.backgroundColor;
        button.style.color = getContrastColor(setting.backgroundColor); // auto black/white text, same rule as the score
        button.style.height = `${setting.height}px`;

        if (setting.autoSeconds !== null && setting.autoSeconds !== undefined) {
            const badge = document.createElement('span');
            badge.style.cssText = 'margin-left:6px;font-size:0.72em;opacity:0.85;white-space:nowrap;';
            badge.innerHTML = `<i class="fas fa-stopwatch"></i> ${setting.autoSeconds}s`;
            button.appendChild(badge);
        }

        button.onclick = () => runActionSetting(setting);
        elements.actionButtonsGrid.appendChild(button);
    });
}

// PlayGroup plugin contract (OBS WebSocket vendor "PlayGroup"):
//   RunAction  { action: "show" | "hide" | "toggle", group: "<PlayGroup group name (with or without ❤️) or UUID>" }
//              -> { ok, matched, error? }   (group is required; each button controls one group)
//   ListGroups {} -> { groups: [{ name, uuid, scene }] }   (only ❤️ PlayGroup groups)
const playGroupToastText = (action, group) => {
    return `PlayGroup ${action || 'Toggle'} → ${(group || '').trim()}`;
};

const runPlayGroupAction = async (action, group = '') => {
    const normalizedAction = String(action || 'Toggle').toLowerCase();
    if (!['show', 'hide', 'toggle'].includes(normalizedAction)) {
        throw new Error(`Unsupported PlayGroup action: ${action}`);
    }
    if (!obs || typeof obs.call !== 'function') {
        throw new Error(translations[currentLang].actionSettingsPlayGroupUnavailable);
    }
    const groupName = String(group || '').trim();
    if (!groupName) {
        throw new Error(translations[currentLang].actionSettingsPlayGroupNameRequired);
    }

    let response;
    try {
        response = await obs.call('CallVendorRequest', {
            vendorName: 'PlayGroup',
            requestType: 'RunAction',
            requestData: { action: normalizedAction, group: groupName }
        });
    } catch (err) {
        console.error('PlayGroup RunAction failed:', err);
        const detail = err?.message || err?.error || err?.code;
        const baseMessage = translations[currentLang].actionSettingsPlayGroupUnavailable;
        throw new Error(detail ? `${baseMessage} (${detail})` : baseMessage);
    }

    const data = response?.responseData;
    if (data && data.ok === false) {
        const trans = translations[currentLang];
        if (data.error === 'GROUP_NOT_FOUND') throw new Error(`${trans.actionSettingsPlayGroupNotFound} ${groupName}`);
        if (data.error === 'GROUP_REQUIRED') throw new Error(trans.actionSettingsPlayGroupNameRequired);
        throw new Error(`${trans.actionSettingsPlayGroupUnavailable} (${data.error || 'unknown'})`);
    }
    return response;
};

// PlayScore plugin contract (OBS WebSocket vendor "PlayScore"):
//   Show { graphic?: "<graphic name or id>" }, Hide {}, List {} -> { sources: [{ onAir, graphics }] }
const callPlayScore = async (requestType, requestData = {}) => {
    const unavailable = translations[currentLang].actionSettingsPlayScoreUnavailable;
    if (!obs || typeof obs.call !== 'function') throw new Error(unavailable);
    let response;
    try {
        response = await obs.call('CallVendorRequest', { vendorName: 'PlayScore', requestType, requestData });
    } catch (err) {
        console.error('PlayScore request failed:', err);
        const detail = err?.message || err?.error || err?.code;
        throw new Error(detail ? `${unavailable} (${detail})` : unavailable);
    }
    const data = response?.responseData;
    if (data && data.ok === false) throw new Error(`${unavailable} (${data.error || 'unknown'})`);
    return data;
};

// Returns the request that was sent ("Show" or "Hide").
const runPlayScoreAction = async (action, graphic = '') => {
    let wanted = String(action || 'Toggle');
    if (wanted === 'Toggle') {
        const list = await callPlayScore('List');
        wanted = (list?.sources || []).some(source => source.onAir) ? 'Hide' : 'Show';
    }
    const name = String(graphic || '').trim();
    await callPlayScore(wanted, wanted === 'Show' && name ? { graphic: name } : {});
    return wanted;
};

// Fills a <datalist> with the graphics of the PlayScore sources.
const refreshPlayScoreGraphics = async () => {
    let list = document.getElementById('playscore-graphics-list');
    if (!list) {
        list = document.createElement('datalist');
        list.id = 'playscore-graphics-list';
        document.body.appendChild(list);
    }
    try {
        const data = await callPlayScore('List');
        list.innerHTML = '';
        const names = new Set();
        (data?.sources || []).forEach(source => (source.graphics || []).forEach(g => names.add(g.name)));
        names.forEach(name => {
            const option = document.createElement('option');
            option.value = name;
            list.appendChild(option);
        });
    } catch (err) {
        console.warn('PlayScore graphics list unavailable:', err);
    }
};

// Fills the shared <datalist> with PlayGroup groups so the Group field can autocomplete.
const refreshPlayGroupGroups = async () => {
    let list = document.getElementById('playgroup-groups-list');
    if (!list) {
        list = document.createElement('datalist');
        list.id = 'playgroup-groups-list';
        document.body.appendChild(list);
    }
    if (!obs || typeof obs.call !== 'function') return;
    try {
        const response = await obs.call('CallVendorRequest', {
            vendorName: 'PlayGroup',
            requestType: 'ListGroups',
            requestData: {}
        });
        const groups = response?.responseData?.groups || [];
        list.innerHTML = '';
        groups.forEach(g => {
            const option = document.createElement('option');
            option.value = g.name;
            option.label = g.scene ? `${g.name} — ${g.scene}` : g.name;
            list.appendChild(option);
        });
    } catch (err) {
        // Older PlayGroup versions have no ListGroups; typing the name still works.
        console.warn('PlayGroup ListGroups unavailable:', err?.message || err);
    }
};

const escapeAttr = value => String(value ?? '')
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const populateActionSettingsTable = (lang) => {
    const trans = translations[lang] || translations.en;
    const settings = loadActionSettings();
    const actionTableBody = elements.actionSettingsTable.querySelector('tbody');

    actionTableBody.innerHTML = '';
    settings.forEach((setting, i) => {
        const index = i + 1;
        const row = actionTableBody.insertRow();
        row.innerHTML = `
            <td>#${index}</td>
            <td><input type="text" id="action-name-${index}" value="${setting.name}" disabled></td>
            <td><input type="color" id="action-color-${index}" value="${setting.backgroundColor}"></td>
            <td><input type="number" id="action-height-${index}" value="${setting.height}" min="25" max="100" style="width: 55px;" disabled></td>
            <td><input type="text" id="action-source-input-${index}" value="${setting.targetSource}" disabled></td>
            <td><input type="text" id="action-scene-input-${index}" value="${setting.targetScene || ''}" placeholder="Current Scene / * = All" disabled></td>
            <td>
                <select id="action-type-${index}" disabled>
                    <option value="Toggle" ${setting.actionType === 'Toggle' ? 'selected' : ''}>Toggle</option>
                    <option value="Show" ${setting.actionType === 'Show' ? 'selected' : ''}>Show</option>
                    <option value="Hide" ${setting.actionType === 'Hide' ? 'selected' : ''}>Hide</option>
                    <option value="Scene" ${setting.actionType === 'Scene' ? 'selected' : ''}>Scene</option>
                    <option value="PlayGroup" ${setting.actionType === 'PlayGroup' ? 'selected' : ''}>PlayGroup</option>
                    <option value="PlayScore" ${setting.actionType === 'PlayScore' ? 'selected' : ''}>PlayScore</option>
                </select>
            </td>
            <td>
                <select id="action-playgroup-action-${index}" disabled>
                    <option value="Toggle" ${setting.playGroupAction === 'Toggle' ? 'selected' : ''}>Toggle</option>
                    <option value="Show" ${setting.playGroupAction === 'Show' ? 'selected' : ''}>Show</option>
                    <option value="Hide" ${setting.playGroupAction === 'Hide' ? 'selected' : ''}>Hide</option>
                </select>
                <input type="text" id="action-playgroup-name-${index}" class="action-playgroup-name" list="playgroup-groups-list"
                    value="${escapeAttr(setting.playGroupName || '')}" placeholder="${escapeAttr(trans.actionSettingsPlayGroupNamePlaceholder)}" disabled>
            </td>
            <td><input type="number" id="action-auto-${index}" value="${setting.autoSeconds ?? ''}" min="0" max="86400" style="width: 62px;"
                placeholder="${escapeAttr(trans.actionSettingsAutoOff)}" title="${escapeAttr(trans.actionSettingsAutoHint)}" disabled></td>
            <td>
                <div class="action-buttons">
                    <button id="action-edit-${index}" class="btn-secondary" title="${trans.edit}"><i class="fas fa-pencil-alt"></i></button>
                    <button id="action-save-${index}" class="btn-success" title="${trans.save}" style="display: none;"><i class="fas fa-save"></i></button>
                    ${index > ACTION_BUTTON_COUNT ? `<button id="action-delete-${index}" class="btn-danger" title="ลบปุ่ม"><i class="fas fa-trash"></i></button>` : ''}
                </div>
            </td>
        `;
        $(`action-color-${index}`).onchange = (e) => {
            $(`actionBtn${index}`).style.backgroundColor = e.target.value;
            $(`actionBtn${index}`).style.color = getContrastColor(e.target.value);
        };
        $(`action-edit-${index}`).onclick = () => toggleActionEditMode(index, true);
        $(`action-save-${index}`).onclick = () => saveActionSettingsRow(index);
        $(`action-type-${index}`).onchange = () => updateActionSettingsRowType(index, true);
        if (index > ACTION_BUTTON_COUNT) $(`action-delete-${index}`).onclick = () => deleteActionButton(index);
        updateActionSettingsRowType(index, false);
    });
    window.toggleActionEditMode = toggleActionEditMode;
    window.saveActionSettingsRow = saveActionSettingsRow;

}

// Welcome Screen Logic
window.enterApp = () => {
    const screen = document.getElementById('welcomeScreen');
    if (screen) {
        screen.style.opacity = '0';
        setTimeout(() => {
            screen.style.display = 'none';
        }, 500);
    }
}
window.createAllObsSources = createAllObsSources;


const loadVisibilitySettings = () => {
    const defaultSettings = {
        score2: true,
        swapCard: true,
        actionButtons: true,
        labelCount: 5,
        // V2.9
        showPlusMinus: true,
        showResetTime: true,
        showResetStart: true,
        showEditTime: true,
        showCountdown: true,
        showUndoHalf: true,
        touchMode: false
    };
    const saved = JSON.parse(localStorage.getItem(VISIBILITY_KEY) || '{}');
    return { ...defaultSettings, ...saved };
}

const applyVisibilitySettings = () => {
    const settings = loadVisibilitySettings();
    elements.score2Card.classList.toggle('hidden', !settings.score2);
    elements.swapCard.classList.toggle('hidden', !settings.swapCard);
    elements.actionButtonsCard.classList.toggle('hidden', !settings.actionButtons);
    if (elements.score2VisibilityCheck) elements.score2VisibilityCheck.checked = settings.score2;
    if (elements.swapCardVisibilityCheck) elements.swapCardVisibilityCheck.checked = settings.swapCard;
    if (elements.actionCardVisibilityCheck) elements.actionCardVisibilityCheck.checked = settings.actionButtons;
    if (elements.touchModeCheck) elements.touchModeCheck.checked = settings.touchMode;
    document.body.classList.toggle('touch-mode', Boolean(settings.touchMode));

    // V2.9 Visibility Logic
    if (elements.visibility_plus_minus) elements.visibility_plus_minus.checked = settings.showPlusMinus;
    // showResetTime removed - always visible
    if (elements.visibility_reset_start) elements.visibility_reset_start.checked = settings.showResetStart;
    if (elements.visibility_edit_time) elements.visibility_edit_time.checked = settings.showEditTime;
    if (elements.visibility_countdown) elements.visibility_countdown.checked = settings.showCountdown;
    if (elements.visibility_undo_half) elements.visibility_undo_half.checked = settings.showUndoHalf;

    // Apply to UI Elements
    if (elements.injuryTimeContainer) elements.injuryTimeContainer.style.display = settings.showPlusMinus ? 'flex' : 'none';

    if (elements.resetToZeroBtn) elements.resetToZeroBtn.style.display = 'inline-flex'; // Always visible
    if (elements.resetToStartBtn) elements.resetToStartBtn.style.display = settings.showResetStart ? 'inline-flex' : 'none';
    if (elements.editTimeBtn) elements.editTimeBtn.style.display = settings.showEditTime ? 'inline-flex' : 'none';

    // Countdown checkbox container
    const countdownLabel = elements.countdownCheck ? elements.countdownCheck.closest('label') : null;
    if (countdownLabel) countdownLabel.style.display = settings.showCountdown ? 'flex' : 'none';

    if (elements.undoHalfBtn) {
        elements.undoHalfBtn.style.display = settings.showUndoHalf ? 'inline-flex' : 'none';
    }


    // Label Visibility Control
    const count = settings.labelCount !== undefined ? settings.labelCount : 5;
    if (elements.labelCountInput) elements.labelCountInput.value = count;

    for (let i = 1; i <= 5; i++) {
        const label = elements[`label${i}`];
        if (label) {
            label.style.display = i <= count ? 'block' : 'none';
        }
    }
}

const saveVisibilitySetting = (key, value) => {
    const settings = loadVisibilitySettings();
    settings[key] = value;
    localStorage.setItem(VISIBILITY_KEY, JSON.stringify(settings));
    applyVisibilitySettings();
    showToast(translations[currentLang].toastSaved, 'success');
}

const populateDynamicLists = (lang) => {
    populateTagsTable(lang);
    populateLabelAllTagsTable(lang);
    populateActionSettingsTable(lang);
    populateKeybindsTable(lang);
    populateHelpTable(lang);
};

const setLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('scoreboardLang', lang);
    elements.languageSelector.value = lang;
    document.documentElement.lang = lang;
    const trans = translations[lang] || translations.en;
    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (trans[key]) el.textContent = trans[key];
    });
    document.querySelectorAll('[data-lang-title]').forEach(el => {
        const key = el.getAttribute('data-lang-title');
        if (trans[key]) el.title = trans[key];
    });
    document.querySelectorAll('[data-lang-html]').forEach(el => {
        const key = el.getAttribute('data-lang-html');
        if (trans[key]) el.innerHTML = trans[key];
    });

    const editLogoPathBtnSpan = elements.editLogoPathBtn.querySelector('span');
    if (elements.logoPathInput.disabled) {
        editLogoPathBtnSpan.textContent = trans.edit;
    } else {
        editLogoPathBtnSpan.textContent = trans.save;
    }

    masterTeamA.name = masterTeamA.name === translations.en.teamA || masterTeamA.name === translations.th.teamA ? trans.teamA : masterTeamA.name;
    masterTeamB.name = masterTeamB.name === translations.en.teamB || masterTeamB.name === translations.th.teamB ? trans.teamB : masterTeamB.name;

    updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2);
    updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2);

    populateDynamicLists(lang);
    populateLogoCacheList(); // Refresh cache list translation/count
};

const getStoredKeybinds = () => {
    const keybindsList = translations[currentLang].keybindsList || [];
    const savedKeybinds = JSON.parse(localStorage.getItem(KEYBINDS_KEY) || '{}');
    const activeKeybinds = {};
    const filteredKeybindsList = keybindsList.filter(item => !item.id.startsWith('actionBtn'));

    filteredKeybindsList.forEach(item => {
        let key;
        if (savedKeybinds[item.id] !== undefined) {
            key = savedKeybinds[item.id];
        } else {
            key = item.default;
        }

        // Only set if key is not empty
        if (key) {
            activeKeybinds[item.id] = key.trim().toUpperCase();
        }
    });

    return activeKeybinds;
}

const resetKeybinds = () => {
    localStorage.removeItem(KEYBINDS_KEY);
    populateKeybindsTable(currentLang);
    showToast(translations[currentLang].resetKeybinds, 'info');
}

const resetTeamColors = () => {
    localStorage.removeItem(TEAM_COLORS_KEY);
    showToast(translations[currentLang].toastColorsCleared, 'info');
}

// Jersey colors are remembered per division ("รุ่น"): the same team name in รุ่น U12 and รุ่นประชาชน keeps
// two separate colors. Key = "<division>||<team>"; without a division the plain team name is used (old format).
let currentColorDivision = '';
const teamColorKey = (teamName, division) => {
    const name = String(teamName || '').replace(/\//g, ' ').trim();
    const div = String(division || '').replace(/\s+/g, ' ').trim();
    return div ? `${div}||${name}` : name;
};

const saveTeamColors = (teamName, color1, color2, division = currentColorDivision, color3) => {
    const defaultNameA = translations[currentLang].teamA;
    const defaultNameB = translations[currentLang].teamB;
    if (!teamName || teamName.replace(/\s/g, '') === defaultNameA || teamName.replace(/\s/g, '') === defaultNameB) return;
    try {
        const colors = JSON.parse(localStorage.getItem(TEAM_COLORS_KEY) || '{}');
        const key = teamColorKey(teamName, division);
        const keep3 = color3 !== undefined ? color3 : (colors[key] && colors[key].color3) || '';
        colors[key] = keep3 ? { color1, color2, color3: keep3 } : { color1, color2 };
        localStorage.setItem(TEAM_COLORS_KEY, JSON.stringify(colors));
    } catch (e) {
        console.error("Failed to save team colors:", e);
    }
};

// With a division: that division's color, else a color saved before divisions were remembered (old key).
const loadTeamColors = (teamName, division = currentColorDivision) => {
    try {
        const colors = JSON.parse(localStorage.getItem(TEAM_COLORS_KEY) || '{}');
        return colors[teamColorKey(teamName, division)] || (division ? colors[teamColorKey(teamName, '')] : undefined);
    } catch (e) {
        console.error("Failed to load team colors:", e);
        return null;
    }
};

// Finds which column holds the division in a Sheet / Excel / CSV. Every user names columns differently
// (label1..label5, "รุ่น", "Category" ...), so: a header that says division wins; otherwise the column whose
// values look like a division ("รุ่น U12", "ประชาชนชาย", "U10", "Senior") and not like a round, field, time,
// match number or team. Returns -1 when nothing looks like a division.
const DIVISION_HEADER_RE = /^(division|category|class|agegroup|age|รุ่น|รุ่นการแข่งขัน|รุ่นอายุ|ประเภท|ประเภทการแข่งขัน|ระดับ)$/i;
const DIVISION_VALUE_RE = /(รุ่น|ประชาชน|อาวุโส|เยาวชน|ยุวชน|อายุ|หญิง|ชาย|นักเรียน|ประถม|มัธยม|ปี\b|^u\s?\d{1,2}\b|\bu\s?\d{1,2}\b|division|category|senior|junior|youth|veteran|master|women|men\b|ladies|open\b|^class\b)/i;
const NOT_DIVISION_VALUE_RE = /(รอบ|ชิง|สาย\s|คู่ที่|สนาม|court|field|pitch|semi|final|group|round|quarter|^\d{1,2}[:.]\d{2}|น\.$|^\d+$|^#\d+$)/i;
const NOT_DIVISION_HEADER_RE = /^(matchid|id|no|teama|teamb|colora2?|colorb2?|logoa|logob|scorea|scoreb|status|winner|time|matchtime|เวลา|field|court|pitch|สนาม|round|รอบ|matchno|matchorder|order|คู่ที่)$/i;
const detectDivisionColumn = (rows) => {
    if (!Array.isArray(rows) || !rows.length || !Array.isArray(rows[0])) return -1;
    const header = rows[0].map(h => String(h || '').toLowerCase().replace(/[\s_\-]+/g, ''));
    const byHeader = header.findIndex(h => DIVISION_HEADER_RE.test(h));
    if (byHeader !== -1) return byHeader;
    const body = rows.slice(1, 400);
    let best = -1, bestScore = 0;
    header.forEach((h, col) => {
        if (NOT_DIVISION_HEADER_RE.test(h)) return;
        let yes = 0, no = 0, filled = 0;
        const distinct = new Set();
        body.forEach(r => {
            const v = String((r && r[col]) ?? '').trim();
            if (!v) return;
            filled++;
            distinct.add(v);
            if (NOT_DIVISION_VALUE_RE.test(v)) no++;
            else if (DIVISION_VALUE_RE.test(v)) yes++;
        });
        if (!filled || !yes) return;
        // Divisions repeat across many matches: few distinct values compared with the rows filled.
        const repeat = distinct.size <= Math.max(1, Math.ceil(filled / 2)) ? 1 : 0.5;
        const score = ((yes - no) / filled) * repeat;
        if (score > bestScore) { bestScore = score; best = col; }
    });
    return bestScore >= 0.5 ? best : -1;
};

const loadLogoCache = () => {
    try {
        logoCache = JSON.parse(localStorage.getItem(LOGO_CACHE_KEY) || '{}');
    } catch (e) {
        console.error("Failed to load logo cache:", e);
        logoCache = {};
    }
}

const saveLogoCache = () => {
    try {
        localStorage.setItem(LOGO_CACHE_KEY, JSON.stringify(logoCache));
        populateLogoCacheList();
    } catch (e) {
        showToast(translations[currentLang].toastCacheSaveFailed, 'error');
        console.error("Failed to save logo to cache:", e);
    }
}

// Finds a logo in the Dock cache by team code / file name / team name (any case, spaces ignored).
// Returns a data: URL (cached image) or an https URL (not cached yet), or '' when unknown.
const resolveCachedLogo = (value) => {
    if (!value) return '';
    const rawKey = String(value).trim();
    if (/^(https?:|data:)/i.test(rawKey)) return rawKey;
    if (isLibraryLogo(rawKey)) return teamLibrary.logo(rawKey);
    const upperKey = rawKey.toUpperCase();
    const lowerKey = rawKey.toLowerCase();
    const logoNameClean = lowerKey.replace(/\s/g, '').replace(/\.(png|jpe?g|gif|webp)$/i, '');
    let found = logoCache[rawKey] || logoCache[upperKey] || logoCache[lowerKey] || logoCache[logoNameClean];
    if (!found) {
        const foundKey = Object.keys(logoCache).find(k => k.toLowerCase() === lowerKey || k.toLowerCase().startsWith(logoNameClean + '.'));
        if (foundKey) found = logoCache[foundKey];
    }
    return found || '';
};

// --- Web logos → OBS ---------------------------------------------------------------------------
// OBS "Image" sources can only show files on disk, so logos that come from jamornz.com (or were
// dropped into the logo cache) are shown through a Browser Source: "logo_team_a_web" / "logo_team_b_web"
// (created with one click in Settings → Logos), or "logo_team_a" / "logo_team_b" themselves when they are
// Browser Sources. The image is embedded in the page, so it keeps working offline.
const WEB_LOGO_MAX_PX = 360;
const lastWebLogo = new Map();

const webLogoPageUrl = (src) => {
    if (!src) return 'about:blank';
    const safeSrc = String(src).replace(/"/g, '%22');
    const html = '<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;width:100%;height:100%;background:transparent;overflow:hidden}'
        + 'img{width:100%;height:100%;object-fit:contain;display:block}</style></head><body><img src="' + safeSrc + '"></body></html>';
    return 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
};

const getInputKind = async (inputName) => {
    try {
        const res = await obs.call('GetInputSettings', { inputName });
        return res.inputKind || '';
    } catch (e) {
        return ''; // input does not exist
    }
};

const pushWebLogo = async (imageSourceName, logoValue, force = false) => {
    const src = resolveCachedLogo(logoValue);
    const pageUrl = webLogoPageUrl(src);
    const targets = [`${imageSourceName}_web`];
    if ((await getInputKind(imageSourceName)).startsWith('browser_source')) targets.unshift(imageSourceName);
    for (const inputName of targets) {
        if (!force && lastWebLogo.get(inputName) === pageUrl) continue;
        try {
            await obs.call('SetInputSettings', { inputName, inputSettings: { url: pageUrl, is_local_file: false } });
            lastWebLogo.set(inputName, pageUrl);
        } catch (e) {
            // The web logo source is optional; nothing to do when it does not exist.
        }
    }
};

// Downloads a logo once and keeps a small copy (data URL) in the Dock cache.
const logoUrlToDataUrl = async (url, cacheMode = 'force-cache') => {
    const response = await fetch(url, { cache: cacheMode });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bitmap = await createImageBitmap(await response.blob());
    const scale = Math.min(1, WEB_LOGO_MAX_PX / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const webp = canvas.toDataURL('image/webp', 0.9);
    return webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/png');
};

// Collects team logos from a jamornz.com tournament (generator logos by team code, and logos that teams
// uploaded in the team portal), stores them in the cache and refreshes the logos on screen and in OBS.
const cacheJamornzLogos = async (tournament) => {
    const toFullUrl = (url) => (url && url.startsWith('/') ? `https://jamornz.com${url}` : url);
    const wanted = new Map(); // cache key -> url
    const teams = Array.isArray(tournament.teams) ? tournament.teams : [];
    if (tournament.teamLogos && typeof tournament.teamLogos === 'object') {
        Object.entries(tournament.teamLogos).forEach(([code, url]) => {
            if (url) wanted.set(String(code).replace(/\s/g, '').toUpperCase(), toFullUrl(url));
        });
    }
    teams.forEach(team => {
        const url = toFullUrl(team?.logo_url);
        if (!url) return;
        const code = String(team.code || '').replace(/\s/g, '').toUpperCase();
        const nameKey = String(team.name || '').replace(/\s/g, '').toLowerCase();
        if (code && !wanted.has(code)) wanted.set(code, url);
        else if (!code && nameKey && !wanted.has(nameKey)) wanted.set(nameKey, url);
        if (nameKey && !logoCache[nameKey]) logoCache[nameKey] = url; // name lookups (in memory until cached)
    });
    if (!wanted.size) return;

    setJamornzConnectionStatus(`<i class="fas fa-spinner fa-spin"></i> กำลังเก็บโลโก้ ${wanted.size} ทีมลงเครื่อง…`, 'info');
    const byUrl = new Map();
    let ok = 0;
    let failed = 0;
    for (const [key, url] of wanted) {
        try {
            if (!byUrl.has(url)) byUrl.set(url, await logoUrlToDataUrl(url));
            logoCache[key] = byUrl.get(url);
            ok += 1;
        } catch (e) {
            logoCache[key] = url; // still shows online
            failed += 1;
            console.warn('[Logo] Could not cache', url, e);
        }
    }
    saveLogoCache();
    updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2);
    updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2);
    setJamornzConnectionStatus(`<i class="fas fa-check-circle"></i> เชื่อมต่อแล้ว · เก็บโลโก้ ${ok} ทีมไว้ในเครื่อง${failed ? ` (โหลดไม่ได้ ${failed})` : ''} — แสดงใน OBS ผ่าน logo_team_a_web / logo_team_b_web`, failed && !ok ? 'error' : 'success');
};

// One click: adds "logo_team_a_web" / "logo_team_b_web" Browser Sources to the current scene at the same
// place and size as the existing logo_team_a / logo_team_b image sources (which are then hidden, not deleted).
const createWebLogoSources = async () => {
    try {
        const { currentProgramSceneName: sceneName } = await obs.call('GetCurrentProgramScene');
        const { inputs } = await obs.call('GetInputList');
        const created = [];
        for (const team of ['a', 'b']) {
            const imageName = `logo_team_${team}`;
            const webName = `${imageName}_web`;
            if (inputs.some(input => input.inputName === webName)) continue;
            const { sceneItemId } = await obs.call('CreateInput', {
                sceneName,
                inputName: webName,
                inputKind: 'browser_source',
                inputSettings: { url: 'about:blank', width: 600, height: 600, is_local_file: false, shutdown: false, restart_when_active: false },
                sceneItemEnabled: true
            });
            try {
                const { sceneItemId: imageItemId } = await obs.call('GetSceneItemId', { sceneName, sourceName: imageName });
                const { sceneItemTransform: t } = await obs.call('GetSceneItemTransform', { sceneName, sceneItemId: imageItemId });
                await obs.call('SetSceneItemTransform', {
                    sceneName, sceneItemId,
                    sceneItemTransform: {
                        positionX: t.positionX, positionY: t.positionY, alignment: t.alignment, rotation: t.rotation,
                        boundsType: 'OBS_BOUNDS_SCALE_INNER', boundsAlignment: 0,
                        boundsWidth: Math.max(1, t.width), boundsHeight: Math.max(1, t.height)
                    }
                });
                await obs.call('SetSceneItemEnabled', { sceneName, sceneItemId: imageItemId, sceneItemEnabled: false });
            } catch (e) {
                // logo_team_x is not in this scene: the new source stays at the top-left; move it in OBS.
            }
            created.push(webName);
        }
        await pushWebLogo('logo_team_a', masterTeamA.logoFile, true);
        await pushWebLogo('logo_team_b', masterTeamB.logoFile, true);
        showToast(created.length ? `สร้าง ${created.join(', ')} ในซีน "${sceneName}" แล้ว` : 'มี logo_team_a_web / logo_team_b_web อยู่แล้ว — อัปเดตโลโก้ให้แล้ว', 'success');
    } catch (e) {
        console.error('[Logo] createWebLogoSources failed', e);
        showToast('สร้าง Source โลโก้ไม่สำเร็จ — ตรวจว่าเชื่อมต่อ OBS แล้ว', 'error');
    }
};
window.createWebLogoSources = createWebLogoSources;

// --- Cached logos → real files for the OBS Image sources ---------------------------------------
// OBS Image sources need a file on disk, but logos from jamornz.com live in the Dock cache. The
// logo is shown in a temporary Browser Source (parked outside the canvas), saved as PNG with the
// obs-websocket "SaveSourceScreenshot" request into the logo folder (or the recording folder),
// and the Image source then points to that full path. Each logo is written once and remembered.
const LOGO_FILE_MAP_KEY = 'logoFileMap_v1';
const LOGO_WRITER_SOURCE = 'jamornz_logo_writer';
const LOGO_FILE_PX = 360;
let logoFileMap = {};
try { logoFileMap = JSON.parse(localStorage.getItem(LOGO_FILE_MAP_KEY) || '{}') || {}; } catch (e) { logoFileMap = {}; }
let logoWriteQueue = Promise.resolve('');
let logoWriterCleanupTimer = null;

const logoContentId = (src) => {
    let h = 5381;
    const step = Math.max(1, Math.floor(src.length / 8192));
    for (let i = 0; i < src.length; i += step) h = ((h << 5) + h + src.charCodeAt(i)) | 0;
    return `${(h >>> 0).toString(36)}${src.length.toString(36)}`;
};
const logoFileKey = (key) => String(key || 'logo').replace(/[^a-z0-9\u0E00-\u0E7F_-]+/gi, '_').slice(0, 40) || 'logo';

const scheduleLogoWriterCleanup = () => {
    clearTimeout(logoWriterCleanupTimer);
    logoWriterCleanupTimer = setTimeout(() => {
        obs.call('RemoveInput', { inputName: LOGO_WRITER_SOURCE }).catch(() => {});
    }, 5000);
};

const writeLogoFile = async (key, src, id) => {
    if (logoFileMap[id]) return logoFileMap[id];
    const url = webLogoPageUrl(src);
    const { currentProgramSceneName: sceneName } = await obs.call('GetCurrentProgramScene');
    let sceneItemId = null;
    if (!(await getInputKind(LOGO_WRITER_SOURCE))) {
        ({ sceneItemId } = await obs.call('CreateInput', {
            sceneName, inputName: LOGO_WRITER_SOURCE, inputKind: 'browser_source', sceneItemEnabled: true,
            inputSettings: { url, width: LOGO_FILE_PX, height: LOGO_FILE_PX, is_local_file: false, shutdown: false, fps: 30 }
        }));
    } else {
        await obs.call('SetInputSettings', { inputName: LOGO_WRITER_SOURCE, inputSettings: { url } });
        try {
            ({ sceneItemId } = await obs.call('GetSceneItemId', { sceneName, sourceName: LOGO_WRITER_SOURCE }));
        } catch (e) {
            ({ sceneItemId } = await obs.call('CreateSceneItem', { sceneName, sourceName: LOGO_WRITER_SOURCE, sceneItemEnabled: true }));
        }
    }
    // Keep it out of sight but active (a hidden Browser Source does not paint).
    if (sceneItemId != null) {
        await obs.call('SetSceneItemTransform', { sceneName, sceneItemId, sceneItemTransform: { positionX: -4000, positionY: -4000 } }).catch(() => {});
    }
    await wait(900);
    const fileName = `jamornz_${logoFileKey(key)}_${id}.png`;
    const folders = [logoFolderPath];
    try {
        const { recordDirectory } = await obs.call('GetRecordDirectory');
        if (recordDirectory) folders.push(String(recordDirectory).replace(/\\/g, '/'));
    } catch (e) { /* older obs-websocket */ }
    let saved = '';
    for (const folder of folders) {
        if (!folder) continue;
        const imageFilePath = `${String(folder).replace(/[\\/]+$/, '')}/${fileName}`;
        try {
            await obs.call('SaveSourceScreenshot', {
                sourceName: LOGO_WRITER_SOURCE, imageFormat: 'png', imageFilePath,
                imageWidth: LOGO_FILE_PX, imageHeight: LOGO_FILE_PX, imageCompressionQuality: -1
            });
            saved = imageFilePath;
            break;
        } catch (e) {
            console.warn('[Logo] Could not save logo file in', folder, e);
        }
    }
    scheduleLogoWriterCleanup();
    if (saved) {
        logoFileMap[id] = saved;
        try { localStorage.setItem(LOGO_FILE_MAP_KEY, JSON.stringify(logoFileMap)); } catch (e) {}
    }
    return saved;
};

const materializeLogoFile = (key, src) => {
    if (!src) return Promise.resolve('');
    const id = logoContentId(src);
    if (logoFileMap[id]) return Promise.resolve(logoFileMap[id]);
    const job = logoWriteQueue.then(() => writeLogoFile(key, src, id)).catch(e => {
        console.warn('[Logo] Writing logo file failed', e);
        return '';
    });
    logoWriteQueue = job;
    return job;
};
window.materializeLogoFile = materializeLogoFile; // for support / debugging

const clearLogoCache = () => {
    logoCache = {};
    localStorage.removeItem(LOGO_CACHE_KEY);
    populateLogoCacheList();
    updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2);
    updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2);
    showToast(translations[currentLang].toastCacheCleared, 'info');
}

const populateLogoCacheList = () => {
    elements.logoCacheList.innerHTML = '';
    const keys = Object.keys(logoCache);

    // Update Count Label
    if (elements.logoCacheCountLabel) {
        elements.logoCacheCountLabel.textContent = `(${keys.length} ${translations[currentLang].logoCacheTotal})`;
    }

    if (keys.length === 0) {
        elements.logoCacheList.classList.remove('logo-cache-grid');
        elements.logoCacheList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted-color);">${translations[currentLang].logoCacheEmpty}</p>`;
        return;
    }

    // V2.9.6.0: logos as a grid (see .logo-cache-grid in theme-pro.css) so the list stays short
    elements.logoCacheList.classList.add('logo-cache-grid');
    keys.forEach(key => {
        const li = document.createElement('li');
        li.className = 'logo-cache-tile';
        li.title = key;
        const img = document.createElement('img');
        img.src = logoCache[key];
        img.alt = key;
        img.loading = 'lazy';
        const span = document.createElement('span');
        span.textContent = key;
        li.appendChild(img);
        li.appendChild(span);

        li.onclick = () => {
            Array.from(elements.logoCacheList.children).forEach(c => c.classList.remove('is-on'));
            li.classList.add('is-on');
            copySourceName(key); // Copy name on click
        };

        elements.logoCacheList.appendChild(li);
    });
}

// --- UPDATED LOGO CACHE HANDLERS (BATCH PROCESSING) ---
const handleFileDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    elements.logoDropZone.style.backgroundColor = 'var(--card-bg-color)';

    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return;

    let successCount = 0;
    let failCount = 0;
    const trans = translations[currentLang];

    // Show processing toast (optional, but good UX)
    showToast("Processing logos...", "info");

    const promises = files.map(file => {
        return new Promise((resolve) => {
            if (!file.type.startsWith('image/')) {
                failCount++;
                resolve();
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                const fileName = file.name.replace(/\.(png|jpe?g|gif|webp)$/i, '');
                const logoKey = fileName.replace(/\s/g, '').toLowerCase();
                logoCache[logoKey] = event.target.result;
                successCount++;
                resolve();
            };
            reader.onerror = () => {
                failCount++;
                resolve();
            };
            reader.readAsDataURL(file);
        });
    });

    await Promise.all(promises);

    if (successCount > 0) {
        saveLogoCache();
    }

    // Summary Toast
    const summaryMsg = `${trans.logoCacheSummary} ${trans.logoCacheSuccess} ${successCount}, ${trans.logoCacheFailed} ${failCount}`;
    showToast(summaryMsg, successCount > 0 ? 'success' : 'error');
}

const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    elements.logoDropZone.style.backgroundColor = '#4a4a4a';
}

const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    elements.logoDropZone.style.backgroundColor = 'var(--card-bg-color)';
}
// --- END LOGO CACHE LOGIC ---


// --- Scoreboard Logic ---
const getTeamInitials = (name) => name ? (name.split(' ').filter(Boolean).length >= 2 ? (name.split(' ')[0][0] + name.split(' ')[1][0]) : name.substring(0, 2)).toUpperCase() : '';

const getContrastColor = (hexColor) => {
    if (!hexColor) return '#ffffff';
    const hex = hexColor.replace('#', '');
    if (hex.length !== 6) return '#ffffff';
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#000000' : '#ffffff';
};

// V2.9.5.8: kit patterns (ลายเสื้อ) for the team cards. Saved per team name so the
// pattern follows the team when sides are swapped or the match is reloaded.
function kitPatternList() {
    return [
        ['solid', 'สีเรียบ'], ['stripes', 'ลายทางตั้ง'], ['hoops', 'ลายขวาง'], ['sash', 'แถบเฉียง'],
        ['halves', 'ครึ่งซีก'], ['centre', 'แถบกลาง'], ['pinstripes', 'เส้นบาง'], ['checkered', 'ตาราง'],
        ['quarters', 'สี่ส่วน'], ['chevron', 'บั้ง V'], ['yoke', 'บ่า/ไหล่'], ['sides', 'ข้างลำตัว'],
        ['fade', 'ไล่สี'], ['twinbars', 'แถบคู่'], ['diamond', 'ตาข่ายเพชร'], ['zigzag', 'ซิกแซก'],
        ['dots', 'จุด'], ['camo', 'ลายพราง'], ['pixel', 'พิกเซล'],
        // V2.9.5.9: big centre bands + horizontal (แนวขวาง) versions
        ['bigcentre', 'แถบกลางใหญ่ (ตั้ง)'], ['bigtwin', 'แถบคู่ใหญ่ (ตั้ง)'],
        ['centre-h', 'แถบกลาง (ขวาง)'], ['bigcentre-h', 'แถบกลางใหญ่ (ขวาง)'],
        ['twinbars-h', 'แถบคู่ (ขวาง)'], ['bigtwin-h', 'แถบคู่ใหญ่ (ขวาง)'],
        ['halves-h', 'ครึ่งบน/ล่าง (ขวาง)'], ['pinstripes-h', 'เส้นบาง (ขวาง)'], ['sash-r', 'แถบเฉียงกลับ'],
        // V2.9.6.1: more vertical (แนวตั้ง) patterns; "3 สี" ones also use the team's third colour
        ['stripes-wide', 'ลายทางตั้งกว้าง'], ['stripes-thin', 'ลายทางตั้งถี่'], ['triple', 'แถบสามเส้น (ตั้ง)'],
        ['left-band', 'แถบตั้งข้างซ้าย'], ['stripes-3', 'ลายทางตั้ง 3 สี'], ['pinstripes-3', 'เส้นบาง 3 สี (ตั้ง)'],
        ['tricolour', 'สามส่วน 3 สี (ตั้ง)'], ['halves-3', 'ครึ่งซีก + เส้นกลาง 3 สี'], ['centre-trim', 'แถบกลางขอบ 3 สี'],
        ['bigcentre-3', 'แถบกลางใหญ่ 3 สี'], ['twinbars-3', 'แถบคู่ 3 สี (ตั้ง)'], ['sides-3', 'ข้างลำตัว 3 สี'],
        ['stripes-fade', 'ลายทางตั้ง ไล่สี 3'], ['hoops-3', 'ลายขวาง 3 สี'], ['tricolour-h', 'สามส่วน 3 สี (ขวาง)'],
        ['sash-3', 'แถบเฉียง 3 สี'],
    ];
}
function kitPatternKey(name) {
    return String(name || '').replace(/\s+/g, '').toLowerCase();
}
function getKitPattern(team, name) {
    try {
        const map = JSON.parse(localStorage.getItem('teamKitPatterns') || '{}');
        const byName = map[kitPatternKey(name)];
        if (byName) return byName;
    } catch (e) {}
    return 'solid';
}
function setKitPattern(team, name, id) {
    try {
        const map = JSON.parse(localStorage.getItem('teamKitPatterns') || '{}');
        const key = kitPatternKey(name);
        if (key) map[key] = id;
        localStorage.setItem('teamKitPatterns', JSON.stringify(map));
    } catch (e) {}
    applyKitPattern(team, id);
    followLibraryTeam(team === 'A' ? masterTeamA : masterTeamB);
    if (window.pushPlayScore) window.pushPlayScore({ [`team${team}.pattern`]: id });
    pushKitState();
}

// V2.9.6.1: live team kit (colours + pattern) for the "Kit Color" Browser Source (kit_color.html).
// Sent on a BroadcastChannel and kept in localStorage, so a source that opens later shows it at once.
const kitChannel = (() => { try { return new BroadcastChannel('kit_color_channel'); } catch (e) { return null; } })();
function kitTeamState(team) {
    const master = team === 'A' ? masterTeamA : masterTeamB;
    const card = document.getElementById(`mbCard${team}`);
    const shown = card ? getComputedStyle(card).getPropertyValue('--team-color').trim() : '';
    return {
        name: String(master.name || '').replace(/\//g, ' '),
        color1: shown || master.color1 || '#ffffff',
        color2: master.color2 || '#000000',
        color3: master.color3 || '',
        pattern: getKitPattern(team, master.name)
    };
}
function pushKitState() {
    try {
        const state = { A: kitTeamState('A'), B: kitTeamState('B'), t: Date.now() };
        localStorage.setItem('kitColorState', JSON.stringify(state));
        if (kitChannel) kitChannel.postMessage(state);
    } catch (e) {}
}
window.pushKitState = pushKitState;
function applyKitPattern(team, id) {
    const el = document.getElementById(`mbPattern${team}`);
    if (!el) return;
    const valid = kitPatternList().some(([key]) => key === id) ? id : 'solid';
    el.className = `mb-pattern kit-pat pat-${valid}`;
}

const updateTeamUI = (team, name, logoFile, color1, color2, score, score2) => {
    const isA = team === 'A';
    const masterTeam = isA ? masterTeamA : masterTeamB;
    // Third colour (V2.9.6.1): kept on the team object, and loaded from the saved team colours when the team changes.
    if (masterTeam.name !== name || masterTeam.color3 === undefined) {
        const savedColors = loadTeamColors(name);
        masterTeam.color3 = (savedColors && savedColors.color3) || '';
    }
    masterTeam.name = name;
    masterTeam.logoFile = logoFile;
    masterTeam.color1 = color1;
    masterTeam.color2 = color2;
    masterTeam.score = score !== undefined ? score : masterTeam.score;
    masterTeam.score2 = score2 !== undefined ? score2 : masterTeam.score2;

    const obsNameSource = isA ? 'name_team_a' : 'name_team_b';
    const obsLogoSource = isA ? 'logo_team_a' : 'logo_team_b';
    const obsColorSource1 = isA ? 'Color_Team_A' : 'Color_Team_B';
    const obsColorSource2 = isA ? 'Color_Team_A_2' : 'Color_Team_B_2';
    const obsScoreSource = isA ? 'score_team_a' : 'score_team_b';
    const obsScore2Source = isA ? 'score2_team_a' : 'score2_team_b';

    const nameEl = isA ? elements.nameA : elements.nameB;
    const logoEl = isA ? elements.logoA : elements.logoB;
    const initialsEl = isA ? elements.initialsA : elements.initialsB;
    const colorEl1 = isA ? elements.colorA : elements.colorB;
    const colorEl2 = isA ? elements.colorA2 : elements.colorB2;
    const scoreEl = isA ? elements.scoreA : elements.scoreB;
    const score2El = isA ? elements.score2A : elements.score2B;

    // Calculate effective color for score display background and OBS
    const bibOverride = document.getElementById(`bibOverride${team}`);
    const isBibActive = bibOverride && bibOverride.checked;
    let effectiveColor1 = masterTeam.color1;
    if (isBibActive) {
        const defaultBibColor = team === 'A' ? '#84cc16' : '#f97316';
        effectiveColor1 = localStorage.getItem(`bib_active_color_${team.toLowerCase()}`) || defaultBibColor;
    }

    nameEl.innerHTML = masterTeam.name.replace(/\//g, '<br>');
    colorEl1.value = masterTeam.color1;
    colorEl2.value = masterTeam.color2;
    initialsEl.textContent = getTeamInitials(masterTeam.name.replace(/\//g, ' '));
    scoreEl.textContent = masterTeam.score;
    scoreEl.style.backgroundColor = effectiveColor1;

    // Contrast text color
    const contrastColor = getContrastColor(effectiveColor1);
    scoreEl.style.color = contrastColor;
    scoreEl.style.webkitTextStroke = "0px";

    // V2.9.5.8 match board: card and +/- buttons follow the (effective) team color.
    const boardCard = document.getElementById(`mbCard${team}`);
    if (boardCard) {
        boardCard.style.setProperty('--team-color', effectiveColor1);
        boardCard.style.setProperty('--team-ink', contrastColor);
        boardCard.style.setProperty('--team-color2', masterTeam.color2 || '#000000');
        if (masterTeam.color3) boardCard.style.setProperty('--team-color3', masterTeam.color3);
        else boardCard.style.removeProperty('--team-color3');
        const sw3 = boardCard.querySelector('.mb-swatches .c3');
        if (sw3) sw3.hidden = !masterTeam.color3;
        applyKitPattern(team, getKitPattern(team, masterTeam.name));
        pushPlayScore({ [`team${team}.pattern`]: getKitPattern(team, masterTeam.name), [`team${team}.bib`]: isBibActive ? '1' : '0' });
        boardCard.classList.toggle('bib-on', !!isBibActive);
    }

    score2El.textContent = masterTeam.score2;

    const tmLogo = getTournamentManagerLogo(masterTeam.logoFile);
    if (tmLogo && tmLogo.src) {
        logoEl.src = tmLogo.src;
        logoEl.style.display = 'block';
        initialsEl.style.display = 'none';
    } else if (masterTeam.logoFile && !tmLogo) {
        const isRemoteLogo = /^(https?:|data:|blob:)/i.test(masterTeam.logoFile);
        if (isRemoteLogo) {
            logoEl.src = masterTeam.logoFile;
            logoEl.style.display = 'block';
            initialsEl.style.display = 'none';
        } else {
        const foundUrl = resolveCachedLogo(masterTeam.logoFile);

        if (foundUrl) {
            logoEl.src = foundUrl;
            logoEl.style.display = 'block';
            initialsEl.style.display = 'none';
        } else {
            const hasExt = /\.(png|jpe?g|gif|webp)$/i.test(masterTeam.logoFile);
            logoEl.src = `file:///${logoFolderPath}/${masterTeam.logoFile}${hasExt ? '' : '.png'}`;
            logoEl.style.display = 'block';
            initialsEl.style.display = 'none';
        }
        }
    } else {
        logoEl.src = '';
        logoEl.style.display = 'none';
        initialsEl.style.display = 'block';
    }

    pushPlayScoreLogo(`team${team}.logo`, logoEl.style.display !== 'none' ? logoEl.src : '');
    setText(obsNameSource, masterTeam.name.replace(/\//g, '\n'));
    // Logos that only exist in the Dock cache (jamornz.com / dropped images) are written to a
    // real PNG file first, then the Image source gets that full path.
    const cachedLogoSrc = resolveCachedLogo(masterTeam.logoFile);
    // Plain file names keep using the logo folder (as before), unless the logo itself is a URL or the
    // Dock is working with jamornz.com logos.
    const isDirectLogoUrl = /^(https?:|data:)/i.test(String(masterTeam.logoFile || '').trim());
    const useCachedLogoFile = !!cachedLogoSrc && /^(data:|https?:)/i.test(cachedLogoSrc)
        && (isDirectLogoUrl || !!jamornzConnection || dataSourceMode === 'jamornz');
    const defaultLogoUpdate = () => useCachedLogoFile
        ? materializeLogoFile(masterTeam.logoFile, cachedLogoSrc)
            .then(path => setImage(obsLogoSource, path || masterTeam.logoFile))
        : setImage(obsLogoSource, masterTeam.logoFile);
    // A hand-picked logo: skip it if another logo was chosen while the file was being written.
    const libraryLogoUpdate = () => materializeLogoFile(logoFile, cachedLogoSrc).then(path => {
        if ((isA ? masterTeamA : masterTeamB).logoFile !== logoFile) return false;
        return setImage(obsLogoSource, path || '');
    });
    const logoUpdatePromise = !tmLogo
        ? (isLibraryLogo(logoFile) ? libraryLogoUpdate() : defaultLogoUpdate())
        : tmLogo.path
            ? setImage(obsLogoSource, tmLogo.path)
            : tmLogo.src
                ? materializeLogoFile(masterTeam.logoFile, tmLogo.src).then(path => setImage(obsLogoSource, path || ''))
                : setImage(obsLogoSource, '');
    pushWebLogo(obsLogoSource, tmLogo ? (tmLogo.src || '') : masterTeam.logoFile).catch(() => {});
    setSourceColor(obsColorSource1, effectiveColor1);
    setSourceColor(obsColorSource2, masterTeam.color2);
    setSourceColor(isA ? 'Color_Team_A_3' : 'Color_Team_B_3', masterTeam.color3 || masterTeam.color2);
    setText(obsScoreSource, masterTeam.score);
    setText(obsScore2Source, masterTeam.score2);
    updateObsLabelAll();
    saveTeamColors(masterTeam.name, masterTeam.color1, masterTeam.color2, currentColorDivision, masterTeam.color3 || '');
    followLibraryTeam(masterTeam);
    pushKitState();
    if (window.broadcastToMobile) window.broadcastToMobile();
    return logoUpdatePromise;
};

let isApplyingMatch = false;

const applyMatch = () => {
    if (isApplyingMatch) {
        console.warn('[OBS Image] Ignored overlapping Load Match request.');
        return Promise.resolve(false);
    }

    // Uncheck and reset bib overrides when match ID changes
    const bibToggleA = document.getElementById('bibOverrideA');
    if (bibToggleA && bibToggleA.checked) {
        bibToggleA.checked = false;
        bibToggleA.dispatchEvent(new Event('change'));
    }
    const bibToggleB = document.getElementById('bibOverrideB');
    if (bibToggleB && bibToggleB.checked) {
        bibToggleB.checked = false;
        bibToggleB.dispatchEvent(new Event('change'));
    }

    if (!sheetData.length) return showToast(translations[currentLang].toastLoadFileFirst, 'error');
    const id = parseInt(elements.matchID.value);
    // After a match entered by hand the Dock shows another match's score: load even the same ID as a new match.
    const matchChanged = manualMatch || (!!lastDockMatchId && lastDockMatchId !== id);
    // The clock is running: the match is already being played (wrong ID or wrong teams picked, or the
    // operator forgot to stop it). Change the match data only; time, half and added time run on.
    const keepClock = matchChanged && !!interval;
    if (jamornzConnection && lastDockMatchId && lastDockMatchId !== id && !confirm(`ยืนยันเปลี่ยนจาก Match ID ${lastDockMatchId} เป็น ${id} ${keepClock ? '(เวลาเดินต่อ ไม่รีเซ็ต)' : 'และเริ่มสถานะแมตช์ใหม่'}?`)) {
        elements.matchID.value = lastDockMatchId;
        return;
    }
    // Website tournament: the match that is left behind is over. Its score is read now, before the next one is loaded.
    if (jamornzConnection && lastDockMatchId && lastDockMatchId !== id && (dockHasResult() || interval)) syncJamornzMatch(dockHasResult() ? 'done' : 'pending', true, lastDockMatchId);
    if (dataSourceMode === 'tournamentManager' && lastDockMatchId && lastDockMatchId !== id) {
        const currentScoreKey = dockResultKey();
        const hasScore = dockHasResult();
        const alreadySynced = syncedManagerMatches.get(lastDockMatchId) === currentScoreKey;
        if (hasScore && !alreadySynced) {
            syncScoreToTournamentManager(lastDockMatchId, true);
        }
    }
    const header = sheetData[0];
    const match = sheetData.slice(1).find(r => parseInt(r[0]) === id);
    if (!match) return showToast(`${translations[currentLang].toastMatchNotFound} ${id}`, 'error');
    isApplyingMatch = true;
    if (elements.loadBtn) elements.loadBtn.disabled = true;
    lastDockMatchId = id;
    setManualMatch(false);
    if (dataSourceMode === 'tournamentManager') {
        try { localStorage.setItem('tmLastMatchId', String(id)); } catch (e) {}
    }
    if (jamornzConnection && matchChanged) {
        masterTeamA.score = masterTeamB.score = 0;
        masterTeamA.score2 = masterTeamB.score2 = 0;
        if (!keepClock) {
            dockMatchStartedAt = new Date().toISOString();
            dockTimerStartedAt = null;
            dockTimerBaseSeconds = 0;
            timer = 0;
            half = '1st';
            updateTimerDisplay();
        }
    } else if (dataSourceMode === 'tournamentManager' && matchChanged) {
        const getRowVal = key => match[header.indexOf(key)] || '';
        const sA = getRowVal('ScoreA');
        const sB = getRowVal('ScoreB');
        masterTeamA.score = (sA !== undefined && sA !== null && String(sA).trim() !== '') ? parseInt(sA) : 0;
        masterTeamB.score = (sB !== undefined && sB !== null && String(sB).trim() !== '') ? parseInt(sB) : 0;
        masterTeamA.score2 = 0;
        masterTeamB.score2 = 0;
        if (!keepClock) {
            dockMatchStartedAt = new Date().toISOString();
            dockTimerStartedAt = null;
            dockTimerBaseSeconds = 0;
            timer = 0;
            half = '1st';
            updateTimerDisplay();
        }
    }
    if (matchChanged) clearPenaltyPanelForNewMatch();
    currentLoadedMatch = match;
    currentLoadedHeaders = header;

    const findHeaderCol = (...names) => {
        if (!header || !Array.isArray(header)) return -1;
        for (const n of names) {
            const idx = header.indexOf(n);
            if (idx !== -1) return idx;
        }
        const cleanNames = names.map(n => String(n).toLowerCase().replace(/[\s_\-]+/g, ''));
        for (let i = 0; i < header.length; i++) {
            const hClean = String(header[i] || '').toLowerCase().replace(/[\s_\-]+/g, '');
            if (cleanNames.includes(hClean)) return i;
        }
        return -1;
    };
    const get = (key, ...aliases) => {
        const idx = findHeaderCol(key, ...aliases);
        return idx !== -1 ? (match[idx] !== undefined && match[idx] !== null ? String(match[idx]).trim() : '') : '';
    };

    let teamAName = get('TeamA') || translations[currentLang].teamA;
    let teamBName = get('TeamB') || translations[currentLang].teamB;
    let colorA1 = get('ColorA') || '#ffffff';
    let colorB1 = get('ColorB') || '#ffffff';
    let colorA2 = get('ColorA2') || '#000000';
    let colorB2 = get('ColorB2') || '#000000';
    let logoAFile = get('LogoA');
    let logoBFile = get('LogoB');
    const divisionCol = detectDivisionColumn(sheetData);
    currentColorDivision = divisionCol !== -1 && match[divisionCol] !== undefined && match[divisionCol] !== null ? String(match[divisionCol]).trim() : '';
    const savedColorA = loadTeamColors(teamAName);
    if (savedColorA) { colorA1 = savedColorA.color1; colorA2 = savedColorA.color2; }
    const savedColorB = loadTeamColors(teamBName);
    if (savedColorB) { colorB1 = savedColorB.color1; colorB2 = savedColorB.color2; }
    const logoAUpdate = updateTeamUI('A', teamAName, logoAFile, colorA1, colorA2, masterTeamA.score, masterTeamA.score2);
    const logoBUpdate = updateTeamUI('B', teamBName, logoBFile, colorB1, colorB2, masterTeamB.score, masterTeamB.score2);

    elements.label1.textContent = get('label1', 'Label 1', 'Round', 'รอบ', 'รอบการแข่งขัน');
    elements.label2.textContent = get('label2', 'Label 2', 'MatchNo', 'MatchOrder', 'Order', 'คู่ที่');
    elements.label3.textContent = get('label3', 'Label 3', 'Field', 'Court', 'Pitch', 'สนาม', 'สนามแข่งขัน');
    elements.label4.textContent = get('label4', 'Label 4', 'Category', 'Division', 'Class', 'รุ่น', 'รุ่นการแข่งขัน');
    elements.label5.textContent = get('label5', 'Label 5', 'Time', 'MatchTime', 'เวลา', 'เวลาแข่งขัน');

    setText('label_1', elements.label1.textContent);
    setText('label_2', elements.label2.textContent);
    setText('label_3', elements.label3.textContent);
    setText('label_4', elements.label4.textContent);
    setText('label_5', elements.label5.textContent);
    updateObsLabelAll();
    if (typeof renderLabelAllDataColumns === 'function') renderLabelAllDataColumns();
    jamornzDoneKey = ''; // loaded again on purpose
    if (jamornzConnection && interval) syncJamornzMatch('live', true); // loaded is not started: the clock or a score starts it
    showToast(keepClock
        ? (currentLang === 'th' ? `เปลี่ยนเป็น ID ${id} แล้ว เวลายังเดินต่อ ไม่รีเซ็ต` : `Changed to ID ${id}. The clock keeps running.`)
        : `${translations[currentLang].toastLoaded} ${id}`, 'success');
    return Promise.allSettled([logoAUpdate, logoBUpdate]).finally(() => {
        isApplyingMatch = false;
        if (elements.loadBtn) elements.loadBtn.disabled = false;
    });
};

const swapTeams = () => {
    [masterTeamA, masterTeamB] = [masterTeamB, masterTeamA];

    const bibOverrideA = document.getElementById('bibOverrideA');
    const bibOverrideB = document.getElementById('bibOverrideB');
    if (bibOverrideA && bibOverrideB) {
        const aChecked = bibOverrideA.checked;
        const bChecked = bibOverrideB.checked;
        
        // Swap active bib colors in localStorage
        const colorA = localStorage.getItem('bib_active_color_a') || '#84cc16';
        const colorB = localStorage.getItem('bib_active_color_b') || '#f97316';
        localStorage.setItem('bib_active_color_a', colorB);
        localStorage.setItem('bib_active_color_b', colorA);
        
        bibOverrideA.checked = bChecked;
        bibOverrideB.checked = aChecked;
        
        bibOverrideA.dispatchEvent(new Event('change'));
        bibOverrideB.dispatchEvent(new Event('change'));
    }

    const tempA = { ...masterTeamA };
    const tempB = { ...masterTeamB };
    updateTeamUI('A', tempA.name, tempA.logoFile, tempA.color1, tempA.color2, tempA.score, tempA.score2);
    updateTeamUI('B', tempB.name, tempB.logoFile, tempB.color1, tempB.color2, tempB.score, tempB.score2);
    showToast(translations[currentLang].toastSwapped, 'info');
};

let scoreActionHistory = [];

const pushScoreHistory = (type, team, delta) => {
    scoreActionHistory.push({
        scoreA: masterTeamA.score,
        scoreB: masterTeamB.score,
        score2A: masterTeamA.score2,
        score2B: masterTeamB.score2,
        type: type,
        team: team,
        delta: delta,
        timestamp: Date.now()
    });
    if (scoreActionHistory.length > 100) {
        scoreActionHistory.shift();
    }
    localStorage.setItem('score_action_history', JSON.stringify(scoreActionHistory));
    if (window.updatePointHistoryList) window.updatePointHistoryList();
};

const pushResetHistory = () => {
    scoreActionHistory.push({
        scoreA: masterTeamA.score,
        scoreB: masterTeamB.score,
        score2A: masterTeamA.score2,
        score2B: masterTeamB.score2,
        type: 'reset',
        timestamp: Date.now()
    });
    localStorage.setItem('score_action_history', JSON.stringify(scoreActionHistory));
    if (window.updatePointHistoryList) window.updatePointHistoryList();
};

const undoLastScore = () => {
    if (!scoreActionHistory.length) {
        showToast("No history to undo", "warning");
        return;
    }
    const lastState = scoreActionHistory.pop();
    localStorage.setItem('score_action_history', JSON.stringify(scoreActionHistory));

    masterTeamA.score = lastState.scoreA;
    masterTeamB.score = lastState.scoreB;
    masterTeamA.score2 = lastState.score2A;
    masterTeamB.score2 = lastState.score2B;

    updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2, masterTeamA.score, masterTeamA.score2);
    updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2, masterTeamB.score, masterTeamB.score2);

    if (window.updatePointHistoryList) window.updatePointHistoryList();
    showToast("Undo successful", "success");
};
window.undoLastScore = undoLastScore;

const changeScore = (team, delta) => {
    pushScoreHistory('score', team, delta);
    const masterTeam = team === 'A' ? masterTeamA : masterTeamB;
    masterTeam.score = Math.max(0, masterTeam.score + delta);
    updateTeamUI(team, masterTeam.name, masterTeam.logoFile, masterTeam.color1, masterTeam.color2, masterTeam.score, masterTeam.score2);
    syncJamornzMatch('live');
};

const changeScore2 = (team, delta) => {
    pushScoreHistory('score2', team, delta);
    const masterTeam = team === 'A' ? masterTeamA : masterTeamB;
    masterTeam.score2 = Math.max(0, masterTeam.score2 + delta);
    updateTeamUI(team, masterTeam.name, masterTeam.logoFile, masterTeam.color1, masterTeam.color2, masterTeam.score, masterTeam.score2);
    syncJamornzMatch('live');
};

const resetScore = () => {
    if (dataSourceMode === 'tournamentManager' && lastDockMatchId) {
        const currentScoreKey = dockResultKey();
        const hasScore = dockHasResult();
        const alreadySynced = syncedManagerMatches.get(lastDockMatchId) === currentScoreKey;
        if (hasScore && !alreadySynced) {
            syncScoreToTournamentManager(lastDockMatchId, true);
        }
    }
    pushResetHistory();
    masterTeamA.score = masterTeamB.score = 0;
    updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2, 0, masterTeamA.score2);
    updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2, 0, masterTeamB.score2);
    showToast(translations[currentLang].toastScoreReset, 'info');
};

const resetScore2 = () => {
    pushResetHistory();
    masterTeamA.score2 = masterTeamB.score2 = 0;
    updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2, masterTeamA.score, 0);
    updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2, masterTeamB.score, 0);
    showToast(translations[currentLang].toastScore2Reset, 'info');
};

// Full reset runs step by step with short pauses so OBS receives every update in order
// (sending everything at once sometimes left the time or the 2nd-half text unchanged in OBS).
let fullResetRunning = false;
const RESET_STEP_DELAY_MS = 180;
const fullReset = async () => {
    if (fullResetRunning) return;
    fullResetRunning = true;
    if (elements.fullResetBtn) elements.fullResetBtn.disabled = true;
    try {
        // 1. Stop the clock first so no timer tick can overwrite the reset.
        stopTimer();

        if (dataSourceMode === 'tournamentManager' && lastDockMatchId) {
            const currentScoreKey = dockResultKey();
            const hasScore = dockHasResult();
            const alreadySynced = syncedManagerMatches.get(lastDockMatchId) === currentScoreKey;
            if (hasScore && !alreadySynced) {
                syncScoreToTournamentManager(lastDockMatchId, true);
            }
        }
        pushResetHistory();

        // 2. Bib overrides off.
        const bibToggleA = document.getElementById('bibOverrideA');
        if (bibToggleA && bibToggleA.checked) {
            bibToggleA.checked = false;
            bibToggleA.dispatchEvent(new Event('change'));
        }
        const bibToggleB = document.getElementById('bibOverrideB');
        if (bibToggleB && bibToggleB.checked) {
            bibToggleB.checked = false;
            bibToggleB.dispatchEvent(new Event('change'));
        }
        await wait(RESET_STEP_DELAY_MS);

        // 3. Scores.
        masterTeamA.score = masterTeamB.score = 0;
        masterTeamA.score2 = masterTeamB.score2 = 0;
        updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2, 0, 0);
        updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2, 0, 0);
        await wait(RESET_STEP_DELAY_MS);

        // 4. Time and injury time.
        timer = 0;
        injuryTime = 0;
        updateTimerDisplay();
        updateInjuryTimeDisplay();
        await setText('time_counter', '00:00');
        await wait(RESET_STEP_DELAY_MS);

        // 5. Half back to the first half.
        resetHalfToDefault();
        await setText('half_text', half);
        await wait(RESET_STEP_DELAY_MS * 2);

        // 6. Send time and half once more, in case OBS dropped an earlier update.
        if (!interval) {
            await setText('time_counter', '00:00');
            await setText('half_text', half);
        }
        showToast(translations[currentLang].toastFullReset, 'info');
    } finally {
        fullResetRunning = false;
        if (elements.fullResetBtn) elements.fullResetBtn.disabled = false;
    }
};

const updateTimerDisplay = () => {
    const m = String(Math.floor(timer / 60)).padStart(2, '0');
    const s = String(timer % 60).padStart(2, '0');
    const timeString = `${m}:${s}`;
    elements.timerText.textContent = timeString;
    setText('time_counter', timeString);
    if (window.broadcastToMobile) window.broadcastToMobile();
};

const startTimer = (opts) => {
    if (interval) return;
    if (typeof checkYoutubeMatchBeforeStart === 'function') checkYoutubeMatchBeforeStart(!!(opts && opts.remote));
    dockTimerBaseSeconds = timer;
    dockTimerStartedAt = new Date().toISOString();
    // V2.9.2: Timer state color
    elements.timerText.classList.add('timer-running');
    elements.timerText.classList.remove('timer-paused');
    updateTimerDisplay(); // Update immediately
    interval = setInterval(() => {
        let counted = false;
        if (isCountdown) {
            if (timer > 0) {
                timer--;
                counted = true;
            } else {
                stopTimer();
            }
        } else {
            timer++;
        }
        updateTimerDisplay();
        if (counted) runCountdownActions(timer);
    }, 1000);
    syncJamornzMatch('live', true); // after the clock is set, or it is sent as standing still
};

const stopTimer = () => {
    if (interval && dockTimerStartedAt) {
        const elapsed = Math.max(0, Math.floor((Date.now() - Date.parse(dockTimerStartedAt)) / 1000));
        dockTimerBaseSeconds = isCountdown ? Math.max(0, dockTimerBaseSeconds - elapsed) : dockTimerBaseSeconds + elapsed;
    } else {
        dockTimerBaseSeconds = timer;
    }
    clearInterval(interval);
    interval = null;
    dockTimerStartedAt = null;
    // V2.9.2: Timer state color
    elements.timerText.classList.remove('timer-running');
    elements.timerText.classList.add('timer-paused');
    updateTimerDisplay(); // Sync stop state immediately
    if (jamornzConnection) syncJamornzMatch('live', true);
};

const resetToStartTime = () => {
    stopTimer();
    timer = countdownStartTime;
    injuryTime = 0;
    updateTimerDisplay();
    updateInjuryTimeDisplay();
};

const resetToZero = () => {
    stopTimer();
    timer = 0;
    injuryTime = 0;
    updateTimerDisplay();
    updateInjuryTimeDisplay();
}

const openTimeSettings = () => {
    const minutes = Math.floor(countdownStartTime / 60);
    const seconds = countdownStartTime % 60;
    elements.startTimeMinutes.value = minutes;
    elements.startTimeSeconds.value = seconds;
    renderTimerRules();
    refreshPlayGroupGroups();
    openPopup(elements.timeSettingsPopup);
};

const validateAndGetTime = () => {
    const trans = translations[currentLang] || translations.en;
    const minutes = parseInt(elements.startTimeMinutes.value, 10);
    const seconds = parseInt(elements.startTimeSeconds.value, 10);
    if (isNaN(minutes) || isNaN(seconds) || minutes < 0 || seconds < 0 || seconds > 59) {
        elements.timeSettingsError.textContent = trans.toastInvalidTime;
        elements.timeSettingsError.style.display = 'block';
        return null;
    }
    return (minutes * 60) + seconds;
}

const saveTimeSettings = () => {
    const newTime = validateAndGetTime();
    if (newTime === null) return;
    countdownStartTime = newTime;
    localStorage.setItem('countdownStartTime', countdownStartTime);
    closeAllPopups();
    showToast(translations[currentLang].toastSaved, 'success');
};

const saveAndUpdateTime = () => {
    const newTime = validateAndGetTime();
    if (newTime === null) return;
    countdownStartTime = newTime;
    localStorage.setItem('countdownStartTime', countdownStartTime);
    timer = newTime;
    updateTimerDisplay();
    closeAllPopups();
    showToast(translations[currentLang].toastTimeSet, 'success');
}

const loadIndicatorSettings = () => {
    const type = localStorage.getItem('indicator_type') || 'dot';
    const direction = localStorage.getItem('indicator_direction') || 'horizontal';
    const width = localStorage.getItem('indicator_width') || '20';
    const height = localStorage.getItem('indicator_height') || '20';
    const gap = localStorage.getItem('indicator_gap') || '8';
    const radius = localStorage.getItem('indicator_radius') || '10';
    const colorActive = localStorage.getItem('indicator_color_active') || '#3b82f6';
    const colorInactive = localStorage.getItem('indicator_color_inactive') || '#4b5563';

    const typeSelect = document.getElementById('indicatorTypeSelect');
    const directionSelect = document.getElementById('indicatorDirectionSelect');
    const widthInput = document.getElementById('indicatorWidthInput');
    const heightInput = document.getElementById('indicatorHeightInput');
    const gapInput = document.getElementById('indicatorGapInput');
    const radiusInput = document.getElementById('indicatorRadiusInput');
    const colorActiveInput = document.getElementById('indicatorActiveColorInput');
    const colorInactiveInput = document.getElementById('indicatorInactiveColorInput');

    if (typeSelect) typeSelect.value = type;
    if (directionSelect) directionSelect.value = direction;
    if (widthInput) widthInput.value = width;
    if (heightInput) heightInput.value = height;
    if (gapInput) gapInput.value = gap;
    if (radiusInput) radiusInput.value = radius;
    if (colorActiveInput) colorActiveInput.value = colorActive;
    if (colorInactiveInput) colorInactiveInput.value = colorInactive;
};

const toggleIndicatorSettings = () => {
    const container = document.getElementById('halfIndicatorSettingsContainer');
    const chevron = document.getElementById('toggleIndicatorChevron');
    if (container && chevron) {
        const isHidden = container.style.display === 'none';
        container.style.display = isHidden ? 'flex' : 'none';
        chevron.className = isHidden ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
    }
};

const createHalfIndicatorObsSource = async (btn) => {
    if (typeof obs === 'undefined') {
        showToast(translations[currentLang].toastObsError || 'OBS not connected', 'error');
        return;
    }
    try {
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...';
        }

        const scene = await obs.call('GetCurrentProgramScene');
        const sceneName = scene.currentProgramSceneName;
        // Dynamic absolute path of half_indicator.html
        const absPath = window.location.href.replace(/\/[^/]*$/, '') + '/half_indicator.html';

        await obs.call('CreateInput', {
            sceneName,
            inputName: 'Half_Indicator_Overlay',
            inputKind: 'browser_source',
            inputSettings: {
                url: absPath,
                width: 500,
                height: 150,
                css: 'body { background: transparent !important; }',
                shutdown: false,
                reroute_audio: false,
            },
            sceneItemEnabled: true,
        });

        showToast('✅ Half_Indicator_Overlay created in OBS!', 'success');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-check"></i> Created!';
            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = `<i class="fas fa-plus-circle"></i> <span data-lang="createIndicatorObsBtn">${translations[currentLang].createIndicatorObsBtn || 'Create OBS Source'}</span>`;
            }, 2000);
        }
    } catch (err) {
        const msg = err?.message || err?.error || String(err);
        if (msg.includes('already exists') || err?.code === 601) {
            showToast('⚠️ Half_Indicator_Overlay already exists.', 'warning');
            if (btn) {
                btn.innerHTML = '<i class="fas fa-check"></i> Already exists';
                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = `<i class="fas fa-plus-circle"></i> <span data-lang="createIndicatorObsBtn">${translations[currentLang].createIndicatorObsBtn || 'Create OBS Source'}</span>`;
                }, 2000);
            }
        } else {
            showToast('❌ OBS Error: ' + msg, 'error');
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = `<i class="fas fa-plus-circle"></i> <span data-lang="createIndicatorObsBtn">${translations[currentLang].createIndicatorObsBtn || 'Create OBS Source'}</span>`;
            }
        }
    }
};

const getHalvesArray = () => {
    const format = localStorage.getItem('halfStyle') || 'ordinal';
    const limit = maxHalves || 2;
    let list = [];
    if (format === 'ordinal') {
        list = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
    } else if (format === 'quarter') {
        list = ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Q11', 'Q12'];
    } else if (format === 'number') {
        list = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    } else if (format === 'h') {
        list = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10', 'H11', 'H12'];
    } else if (format === 'half') {
        list = ['1st Half', '2nd Half', '3rd Half', '4th Half', '5th Half', '6th Half', '7th Half', '8th Half', '9th Half', '10th Half', '11th Half', '12th Half'];
    } else if (format === 'thai') {
        list = ['ครึ่งแรก', 'ครึ่งหลัง', 'ครึ่งที่ 3', 'ครึ่งที่ 4', 'ครึ่งที่ 5', 'ครึ่งที่ 6', 'ครึ่งที่ 7', 'ครึ่งที่ 8', 'ครึ่งที่ 9', 'ครึ่งที่ 10', 'ครึ่งที่ 11', 'ครึ่งที่ 12'];
    } else if (format === 'set') {
        list = ['Set 1', 'Set 2', 'Set 3', 'Set 4', 'Set 5', 'Set 6', 'Set 7', 'Set 8', 'Set 9', 'Set 10', 'Set 11', 'Set 12'];
    } else if (format === 'game') {
        list = ['Game 1', 'Game 2', 'Game 3', 'Game 4', 'Game 5', 'Game 6', 'Game 7', 'Game 8', 'Game 9', 'Game 10', 'Game 11', 'Game 12'];
    } else if (format === 'custom') {
        const customVal = localStorage.getItem('customHalfFormat') || '';
        if (customVal.trim()) {
            list = customVal.split(',').map(s => s.trim()).filter(Boolean);
        }
        if (list.length === 0) {
            list = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
        }
    } else {
        list = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
    }
    return list.slice(0, limit);
};

const resetHalfToDefault = () => {
    const activeHalves = getHalvesArray();
    half = activeHalves[0] || '1st';
    const html = `<span class="half-ordinal">${half}</span>`;
    if (elements.halfText) elements.halfText.innerHTML = html;
    setText('half_text', half);
    localStorage.setItem('half', half);
};

const setHalfStyle = (newStyle) => {
    const oldActiveHalves = getHalvesArray();
    const oldIndex = oldActiveHalves.indexOf(half);
    
    localStorage.setItem('halfStyle', newStyle);
    
    const newActiveHalves = getHalvesArray();
    let newIndex = oldIndex;
    if (newIndex === -1 || newIndex >= newActiveHalves.length) {
        newIndex = 0;
    }
    
    half = newActiveHalves[newIndex] || '1st';
    const html = `<span class="half-ordinal">${half}</span>`;
    if (elements.halfText) elements.halfText.innerHTML = html;
    setText('half_text', half);
    localStorage.setItem('half', half);
};

const toggleHalf = async () => {
    const activeHalves = getHalvesArray();

    let currentIndex = activeHalves.indexOf(half);
    if (currentIndex === -1) currentIndex = 0;

    let nextIndex = (currentIndex + 1) % activeHalves.length;
    const nextHalf = activeHalves[nextIndex];

    const bibOverrideA = document.getElementById('bibOverrideA');
    const bibOverrideB = document.getElementById('bibOverrideB');
    const hasBib = (bibOverrideA && bibOverrideA.checked) || (bibOverrideB && bibOverrideB.checked);

    // Ask to swap bib color when transitioning from index 0 to index 1 (e.g., 1st to 2nd half)
    if (currentIndex === 0 && nextIndex === 1 && hasBib) {
        const isThai = currentLang === 'th';
        const msg = isThai ? 
            'คุณต้องการสลับสีเสื้อเอี้ยม (ดึงสีเสื้อเอี้ยมไปอีกฝั่ง) หรือไม่?' : 
            'Do you want to swap the bib colors (pull the bib color to the other side)?';
        const title = isThai ? 'สลับสีเสื้อเอี้ยม' : 'Swap Bib Color';
        const yesText = isThai ? 'สลับ' : 'Swap';
        
        const confirmed = await window.customConfirm(msg, title, 'fa-exchange-alt', yesText, 'btn-warning');
        if (confirmed) {
            const aChecked = bibOverrideA ? bibOverrideA.checked : false;
            const bChecked = bibOverrideB ? bibOverrideB.checked : false;
            
            // Swap active bib colors in localStorage
            const colorA = localStorage.getItem('bib_active_color_a') || '#84cc16';
            const colorB = localStorage.getItem('bib_active_color_b') || '#f97316';
            localStorage.setItem('bib_active_color_a', colorB);
            localStorage.setItem('bib_active_color_b', colorA);
            
            // Update the custom color inputs
            const bibCustomColorA = document.getElementById('bibCustomColorA');
            const bibCustomColorB = document.getElementById('bibCustomColorB');
            if (bibCustomColorA) bibCustomColorA.value = colorB;
            if (bibCustomColorB) bibCustomColorB.value = colorA;
            
            if (bibOverrideA) bibOverrideA.checked = bChecked;
            if (bibOverrideB) bibOverrideB.checked = aChecked;
            
            if (bibOverrideA) bibOverrideA.dispatchEvent(new Event('change'));
            if (bibOverrideB) bibOverrideB.dispatchEvent(new Event('change'));
        }
    }
    // Check if bib overrides are active before changing half/round back to index 0
    else if (nextIndex === 0 && hasBib) {
        const isThai = currentLang === 'th';
        const msg = isThai ?
            'คุณต้องการสลับทีมที่ใส่เสื้อเอี้ยม สำหรับครึ่งแรกใหม่หรือไม่?\n(ตกลง = สลับทีมที่ใส่เสื้อเอี้ยม, ยกเลิก = ปิดการใช้งานเสื้อเอี้ยมทั้งหมด)' :
            'Do you want to swap the bib teams for the first half?\n(OK = Swap bib teams, Cancel = Disable all bibs)';
        const title = isThai ? 'สลับเสื้อเอี้ยมสำหรับครึ่งแรก' : 'Swap Bib for First Half';
        const yesText = isThai ? 'สลับ' : 'Swap';

        const confirmed = await window.customConfirm(msg, title, 'fa-exchange-alt', yesText, 'btn-warning');
        if (confirmed) {
            // Swap the checkbox checked states
            const aChecked = bibOverrideA ? bibOverrideA.checked : false;
            const bChecked = bibOverrideB ? bibOverrideB.checked : false;
            if (aChecked !== bChecked) {
                // Swap active bib colors in localStorage
                const colorA = localStorage.getItem('bib_active_color_a') || '#84cc16';
                const colorB = localStorage.getItem('bib_active_color_b') || '#f97316';
                localStorage.setItem('bib_active_color_a', colorB);
                localStorage.setItem('bib_active_color_b', colorA);

                // Update the custom color inputs
                const bibCustomColorA = document.getElementById('bibCustomColorA');
                const bibCustomColorB = document.getElementById('bibCustomColorB');
                if (bibCustomColorA) bibCustomColorA.value = colorB;
                if (bibCustomColorB) bibCustomColorB.value = colorA;

                if (bibOverrideA) bibOverrideA.checked = bChecked;
                if (bibOverrideB) bibOverrideB.checked = aChecked;
                if (bibOverrideA) bibOverrideA.dispatchEvent(new Event('change'));
                if (bibOverrideB) bibOverrideB.dispatchEvent(new Event('change'));
            }
        } else {
            // Turn off bib overrides on both teams
            if (bibOverrideA && bibOverrideA.checked) {
                bibOverrideA.checked = false;
                bibOverrideA.dispatchEvent(new Event('change'));
            }
            if (bibOverrideB && bibOverrideB.checked) {
                bibOverrideB.checked = false;
                bibOverrideB.dispatchEvent(new Event('change'));
            }
        }
    }

    half = nextHalf;

    // V2.9.2: Styled Half Text
    const html = `<span class="half-ordinal">${half}</span>`;
    if (elements.halfText) elements.halfText.innerHTML = html;
    setText('half_text', half);
    localStorage.setItem('half', half);
};

const undoHalf = async () => {
    const activeHalves = getHalvesArray();

    let currentIndex = activeHalves.indexOf(half);
    if (currentIndex === -1) currentIndex = 0;

    let prevIndex = (currentIndex - 1 + activeHalves.length) % activeHalves.length;
    const prevHalf = activeHalves[prevIndex];

    const bibOverrideA = document.getElementById('bibOverrideA');
    const bibOverrideB = document.getElementById('bibOverrideB');
    const hasBib = (bibOverrideA && bibOverrideA.checked) || (bibOverrideB && bibOverrideB.checked);

    // If going from index 1 back to index 0, offer to swap back
    if (currentIndex === 1 && prevIndex === 0 && hasBib) {
        const isThai = currentLang === 'th';
        const msg = isThai ? 
            'คุณต้องการสลับสีเสื้อเอี้ยมกลับคืน (ดึงสีเสื้อเอี้ยมไปอีกฝั่ง) หรือไม่?' : 
            'Do you want to swap the bib colors back (pull the bib color to the other side)?';
        const title = isThai ? 'สลับสีเสื้อเอี้ยมกลับ' : 'Swap Bib Color Back';
        const yesText = isThai ? 'สลับ' : 'Swap';
        
        const confirmed = await window.customConfirm(msg, title, 'fa-exchange-alt', yesText, 'btn-warning');
        if (confirmed) {
            const aChecked = bibOverrideA ? bibOverrideA.checked : false;
            const bChecked = bibOverrideB ? bibOverrideB.checked : false;
            
            // Swap active bib colors in localStorage
            const colorA = localStorage.getItem('bib_active_color_a') || '#84cc16';
            const colorB = localStorage.getItem('bib_active_color_b') || '#f97316';
            localStorage.setItem('bib_active_color_a', colorB);
            localStorage.setItem('bib_active_color_b', colorA);
            
            // Update the custom color inputs
            const bibCustomColorA = document.getElementById('bibCustomColorA');
            const bibCustomColorB = document.getElementById('bibCustomColorB');
            if (bibCustomColorA) bibCustomColorA.value = colorB;
            if (bibCustomColorB) bibCustomColorB.value = colorA;
            
            if (bibOverrideA) bibOverrideA.checked = bChecked;
            if (bibOverrideB) bibOverrideB.checked = aChecked;
            
            if (bibOverrideA) bibOverrideA.dispatchEvent(new Event('change'));
            if (bibOverrideB) bibOverrideB.dispatchEvent(new Event('change'));
        }
    }

    half = prevHalf;

    // V2.9.2: Styled Half Text
    const html = `<span class="half-ordinal">${half}</span>`;
    if (elements.halfText) elements.halfText.innerHTML = html;
    setText('half_text', half);
    localStorage.setItem('half', half);
};

const updateInjuryTimeDisplay = () => {
    const displayString = injuryTime > 0 ? `+${injuryTime}` : '+0';
    elements.injuryTimeDisplay.textContent = displayString;
    setText('injury_time_text', displayString);
};

const changeInjuryTime = (delta) => {
    injuryTime = Math.max(0, injuryTime + delta);
    updateInjuryTimeDisplay();
};

const handleExcel = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx, .xls';
    input.onchange = e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = event => {
            try {
                const data = new Uint8Array(event.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                window.currentWorkbook = workbook; // Save globally for Display Table
                // V2.9.3: Use selected sheet tab index (re-read from localStorage)
                const currentTabIndex = parseInt(localStorage.getItem('googleSheetTabIndex') || '1');
                const sheetIndex = Math.max(0, Math.min(currentTabIndex - 1, workbook.SheetNames.length - 1));
                const sheetName = workbook.SheetNames[sheetIndex];
                sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });
                showToast(`${translations[currentLang].toastSuccess} (Sheet: ${sheetName})`, 'success');
            } catch (err) {
                showToast(err.message, 'error');
            }
        };
        reader.readAsArrayBuffer(file);
    };
    input.click();
};

const fetchGoogleSheet = async () => {
    if (!googleSheetUrl) return showToast(translations[currentLang].toastGoogleSheetError, 'error');

    // Extract ID (basic regex for standard URLs)
    const match = googleSheetUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
    if (!match) return showToast(translations[currentLang].toastGoogleSheetError, 'error');
    const docId = match[1];
    
    // V2.9.3: Build export URL with sheet tab (gid) support
    // Note: For CSV export, Google Sheets uses gid parameter
    // We fetch full XLSX instead to support sheet selection by index
    const exportUrl = `https://docs.google.com/spreadsheets/d/${docId}/export?format=xlsx`;

    try {
        const loadingToast = document.createElement('div');
        loadingToast.className = 'toast info';
        loadingToast.textContent = "Fetching Google Sheet...";
        elements.toastContainer.appendChild(loadingToast);

        const response = await fetch(exportUrl);
        if (!response.ok) throw new Error("Network response was not ok");
        const arrayBuffer = await response.arrayBuffer();

        // Remove loading toast
        loadingToast.remove();

        const workbook = XLSX.read(new Uint8Array(arrayBuffer), { type: 'array' });
        window.currentWorkbook = workbook; // Save globally for Display Table
        // V2.9.3: Use selected sheet tab index (re-read from localStorage)
        const currentTabIndex = parseInt(localStorage.getItem('googleSheetTabIndex') || '1');
        const sheetIndex = Math.max(0, Math.min(currentTabIndex - 1, workbook.SheetNames.length - 1));
        const sheetName = workbook.SheetNames[sheetIndex];
        sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });

        showToast(`${translations[currentLang].toastGoogleSheetSuccess} (Sheet: ${sheetName})`, 'success');
        // Auto-refresh match data if ID matches
        const currentId = parseInt(elements.matchID.value);
        if (sheetData.length > 1) {
            // Optional: could auto-apply match here
        }

    } catch (e) {
        console.error(e);
        showToast(translations[currentLang].toastGoogleSheetError, 'error');
    }
}
window.fetchGoogleSheet = fetchGoogleSheet;

// ─── Jamornz.com Tournament Data Source (V2.9.5.5) ──────────────────────────
function parseJamornzInput(input) {
    if (!input) return null;
    let raw = input.trim();
    // Handle formula =IMPORTDATA("...")
    const formulaMatch = raw.match(/IMPORTDATA\s*\(\s*["']([^"']+)["']\s*\)/i);
    if (formulaMatch) raw = formulaMatch[1];

    // Handle tournament page links: public view, organizer portal and team portal
    //   https://jamornz.com/tournament/view/:slug/:id
    //   https://jamornz.com/tournament/organizer/:slug/:id
    //   https://jamornz.com/tournament/team-portal/:slug/:id
    // (:slug may be the profile name or the user ID; the API accepts both)
    const viewMatch = raw.match(/tournament\/(?:view|organizer|team-portal)\/([^/?#]+)\/([^/?#]+)/i);
    if (viewMatch) {
        let dockPin = '';
        try { dockPin = new URL(raw).searchParams.get('dockPin') || ''; } catch(e) {}
        return { slug: viewMatch[1], id: viewMatch[2], dockPin };
    }

    // Handle API URL: .../tournament.php?...
    try {
        const u = new URL(raw);
        const slug = u.searchParams.get('slug') || u.searchParams.get('userId');
        const id = u.searchParams.get('id');
        const round = u.searchParams.get('round');
        const dockPin = u.searchParams.get('dockPin') || '';
        if (slug && id) return { slug, id, round, dockPin };
    } catch(e) {}

    // Fallback if user just entered ID (UUID)
    if (/^[0-9a-fA-F-]{20,}$/.test(raw)) {
        return { slug: '', id: raw };
    }
    return null;
}

const buildSheetDataFromJamornz = (tournament) => {
    const header = ['MatchID', 'TeamA', 'TeamB', 'ColorA', 'ColorB', 'ColorA2', 'ColorB2', 'LogoA', 'LogoB', 'label1', 'label2', 'label3', 'label4', 'label5'];
    const rows = [header];
    let matchCounter = 1;

    const getCleanLogo = (code, fallback) => {
        const c = code ? String(code).trim() : '';
        if (c && c !== '-') {
            return /^[a-z]\d+$/i.test(c) ? c.toUpperCase() : c;
        }
        const fb = fallback ? String(fallback).trim() : '';
        if (fb && fb !== '-') {
            return /^[a-z]\d+$/i.test(fb) ? fb.toUpperCase() : fb;
        }
        return '';
    };

    // 1. Group Stage matches
    const sessions = tournament.sessions || [];
    sessions.forEach(s => {
        (s.matches || []).forEach((m, mi) => {
            rows.push([
                matchCounter++,
                m.team1 || '',
                m.team2 || '',
                '#ffffff',
                '#ffffff',
                '#000000',
                '#000000',
                getCleanLogo(m.code1, m.logo1),
                getCleanLogo(m.code2, m.logo2),
                'รอบแรก',
                `คู่ที่ ${m.num || (mi + 1)}`,
                `สนามที่ ${m.field || 1}`,
                'รุ่นประชาชน',
                m.time || ''
            ]);
        });
    });

    // 2. Knockout Stage matches
    const rounds = tournament.rounds || [];
    rounds.forEach(r => {
        (r.matches || []).forEach((m, mi) => {
            rows.push([
                matchCounter++,
                m.name1 || '',
                m.name2 || '',
                '#ffffff',
                '#ffffff',
                '#000000',
                '#000000',
                getCleanLogo(m.code1, m.logo1),
                getCleanLogo(m.code2, m.logo2),
                r.label || 'รอบน็อคเอาท์',
                `คู่ที่ ${m.roundPairNumber || Math.floor(mi / Math.max(1, Number(r.fieldCount) || 1)) + 1}`,
                `สนามที่ ${m.field || r.field || 1}`,
                'รุ่นประชาชน',
                m.time || r.timeStart || ''
            ]);
        });
    });

    return rows;
};

const buildWorkbookFromJamornz = (tournament) => {
    const wb = XLSX.utils.book_new();
    
    // Sheet 1: All Matches in continuous sequence
    const allData = buildSheetDataFromJamornz(tournament);
    const allWs = XLSX.utils.aoa_to_sheet(allData);
    XLSX.utils.book_append_sheet(wb, allWs, 'แมตช์ทั้งหมด');

    return wb;
};

const setJamornzConnectionStatus = (message, type = 'info') => {
    const status = document.getElementById('jamornzConnectionStatus');
    if (!status) return;
    const colors = type === 'success'
        ? ['rgba(34,197,94,.12)', '#4ade80', 'rgba(34,197,94,.35)']
        : type === 'error'
            ? ['rgba(239,68,68,.12)', '#f87171', 'rgba(239,68,68,.35)']
            : ['rgba(56,189,248,.10)', '#7dd3fc', 'rgba(56,189,248,.30)'];
    status.style.display = 'block';
    status.style.background = colors[0];
    status.style.color = colors[1];
    status.style.border = `1px solid ${colors[2]}`;
    status.innerHTML = message;
};

const fetchJamornzTournament = async () => {
    if (!jamornzTournamentUrl) {
        return showToast('กรุณาระบุ URL หรือ ID ของการแข่งขัน Jamornz', 'error');
    }

    const parsed = parseJamornzInput(jamornzTournamentUrl);
    if (!parsed || !parsed.id) {
        return showToast('รูปแบบ Jamornz URL ไม่ถูกต้อง', 'error');
    }

    const slug = parsed.slug || '';
    const id = parsed.id;
    const passwordInput = document.getElementById('jamornzPasswordInput');
    const pin = (passwordInput?.value || parsed.dockPin || '').trim();
    // 4-digit PIN from the website (older tournaments may still have a 5-digit Dock PIN).
    if (!/^\d{4,6}$/.test(pin)) {
        setJamornzConnectionStatus('<i class="fas fa-exclamation-circle"></i> กรุณากรอกรหัสเชื่อมต่อ 4 หลัก', 'error');
        return showToast('กรุณากรอกรหัสเชื่อมต่อ 4 หลัก', 'error');
    }
    const apiUrl = `https://jamornz.com/api/tournament.php?action=public_load&slug=${encodeURIComponent(slug)}&id=${encodeURIComponent(id)}`;

    let loadingToast = null;
    try {
        loadingToast = document.createElement('div');
        loadingToast.className = 'toast info';
        loadingToast.textContent = 'กำลังโหลดข้อมูลจาก jamornz.com...';
        elements.toastContainer.appendChild(loadingToast);

        setJamornzConnectionStatus('<i class="fas fa-spinner fa-spin"></i> กำลังตรวจสอบรหัสและเชื่อมต่อ...', 'info');
        const verifyUrl = `https://jamornz.com/api/tournament.php?action=public_export_csv&slug=${encodeURIComponent(slug)}&id=${encodeURIComponent(id)}&round=all&dockPin=${encodeURIComponent(pin)}`;
        const verifyResponse = await fetch(verifyUrl);
        if (!verifyResponse.ok) {
            if (verifyResponse.status === 403) throw new Error('รหัส VIP ไม่ถูกต้อง กรุณาตรวจสอบแล้วลองอีกครั้ง');
            throw new Error('ไม่สามารถตรวจสอบรหัสเชื่อมต่อได้');
        }

        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ Jamornz ได้');
        const resJson = await response.json();
        loadingToast.remove();
        loadingToast = null;

        if (!resJson.success || !resJson.tournament) {
            throw new Error(resJson.message || 'ไม่พบข้อมูลรายการแข่งขัน');
        }

        const tournament = resJson.tournament;
        currentJamornzData = tournament;
        jamornzConnection = { slug, id, pin };
        localStorage.setItem('jamornzPassword', pin);
        if (passwordInput) passwordInput.disabled = true;

        // Auto-cache team logos in logoCache (supporting uppercase, lowercase, and full URLs)
        if (tournament.teamLogos && typeof tournament.teamLogos === 'object') {
            Object.entries(tournament.teamLogos).forEach(([code, url]) => {
                if (url) {
                    const fullUrl = url.startsWith('/') ? `https://jamornz.com${url}` : url;
                    const cleanCode = code.replace(/\s/g, '');
                    logoCache[cleanCode] = fullUrl;
                    logoCache[cleanCode.toUpperCase()] = fullUrl;
                    logoCache[cleanCode.toLowerCase()] = fullUrl;
                    const team = (tournament.teams || []).find(item => item.code === code || item.code?.toUpperCase() === cleanCode.toUpperCase());
                    if (team?.name) {
                        const cleanName = team.name.replace(/\s/g, '');
                        logoCache[cleanName] = fullUrl;
                        logoCache[cleanName.toUpperCase()] = fullUrl;
                        logoCache[cleanName.toLowerCase()] = fullUrl;
                    }
                }
            });
        }

        // Build continuous sheetData for all matches
        sheetData = buildSheetDataFromJamornz(tournament);

        // Build in-memory workbook for Display Table
        window.currentWorkbook = buildWorkbookFromJamornz(tournament);

        setJamornzConnectionStatus('<i class="fas fa-check-circle"></i> รหัสถูกต้อง — เชื่อมต่อกับเว็บไซต์แล้ว พร้อมส่งคะแนนกลับสู่ตารางการแข่งขัน', 'success');
        showToast(`เชื่อมต่อสำเร็จ: ${tournament.name || 'ทัวร์นาเมนต์'} (${sheetData.length - 1} คู่)`, 'success');
        cacheJamornzLogos(tournament).catch(err => console.warn('[Logo] cache failed', err));
    } catch (err) {
        if (loadingToast) loadingToast.remove();
        console.error('Jamornz fetch error:', err);
        jamornzConnection = null;
        setJamornzConnectionStatus(`<i class="fas fa-times-circle"></i> ${err.message}`, 'error');
        showToast(`เกิดข้อผิดพลาด: ${err.message}`, 'error');
    }
};
window.fetchJamornzTournament = fetchJamornzTournament;

let jamornzDoneKey = ''; // "id:result" already saved as finished: the clock stopping afterwards must not reopen it
function syncJamornzMatch(status = 'live', immediate = false, matchId = parseInt(elements.matchID?.value)) {
    if (!jamornzConnection || !matchId || manualMatch) return Promise.resolve(false);
    const penalty = getDockPenaltyResult();
    const key = `${matchId}:${dockResultKey()}`;
    if (status === 'done') jamornzDoneKey = key;
    else if (jamornzDoneKey === key && !interval) return Promise.resolve(false);
    else if (jamornzDoneKey.startsWith(`${matchId}:`) && !dockHasResult()) return Promise.resolve(false); // confirmed, then the Dock was reset for the next match: keep the saved result
    const score1 = masterTeamA.score, score2 = masterTeamB.score; // a finished match is sent with its own score, not the next one's
    const send = async () => {
        const live = status === 'live';
        const header = sheetData[0] || [];
        const match = sheetData.slice(1).find(row => parseInt(row[0]) === matchId);
        const get = key => match ? match[header.indexOf(key)] : '';
        const field = parseInt(String(get('label3') || 'สนามที่ 1').match(/\d+/)?.[0] || '1');
        try {
            const response = await fetch('https://jamornz.com/api/tournament.php?action=dock_update', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...jamornzConnection, matchId, score1: live ? masterTeamA.score : score1, score2: live ? masterTeamB.score : score2,
                    penalty1: penalty ? penalty.A : null, penalty2: penalty ? penalty.B : null, shirtColor1: masterTeamA.color1, shirtColor2: masterTeamB.color1,
                    half, field, status, startedAt: dockMatchStartedAt || (dockMatchStartedAt = new Date().toISOString()),
                    timerStartedAt: dockTimerStartedAt, timerBaseSeconds: interval ? dockTimerBaseSeconds : timer,
                    timerRunning: live && Boolean(interval), isCountdown })
            });
            if (!response.ok) {
                const result = await response.json().catch(() => ({}));
                throw new Error(result.message || `ส่งข้อมูลกลับไม่สำเร็จ (${response.status})`);
            }
            return true;
        } catch (error) {
            console.error('Jamornz sync failed', error);
            setJamornzConnectionStatus(`<i class="fas fa-exclamation-triangle"></i> การเชื่อมต่อมีปัญหา: ${error.message}`, 'error');
            if (status === 'done') jamornzDoneKey = '';
            return false;
        }
    };
    clearTimeout(dockSyncTimer);
    if (immediate) return send();
    dockSyncTimer = setTimeout(send, 450);
    return Promise.resolve(true);
}
window.syncJamornzMatch = syncJamornzMatch;

// The "ยืนยันคะแนน" button with a website tournament: save this match as finished.
async function finishJamornzMatch() {
    if (!jamornzConnection || manualMatch) return showToast('เชื่อมต่อเว็บและโหลดคู่จากตารางก่อน', 'error');
    const penalty = getDockPenaltyResult();
    const ok = await syncJamornzMatch('done', true, lastDockMatchId || undefined);
    showToast(ok ? `บันทึกผล ${masterTeamA.score}-${masterTeamB.score}${penalty ? ` (จุดโทษ ${penalty.A}-${penalty.B})` : ''} ขึ้นเว็บแล้ว` : 'บันทึกผลขึ้นเว็บไม่สำเร็จ', ok ? 'success' : 'error');
}

// ---------- TournamentManager: the match on air ----------
// Score, penalties, half and clock go to TournamentManager on this computer while the match is played; it shows
// them and passes them on to jamornz.com. Something is sent only when it changes. A running clock is sent once,
// with the second it shows; the receiver counts on by itself. Every 30 s a hello says the Dock is still open.
// The result itself is still saved only by "ยืนยันคะแนน" (syncScoreToTournamentManager).
let tmLiveKey = '', tmLiveClock = null, tmLiveAt = 0, tmLiveBusy = false, tmLiveWait = 0;
const tmLiveState = () => {
    if (dataSourceMode !== 'tournamentManager' || !lastDockMatchId || !sheetData.length || isApplyingMatch) return null;
    const header = sheetData[0] || [];
    const row = sheetData.slice(1).find(r => parseInt(r[0]) === lastDockMatchId);
    const uid = row && row[header.indexOf('MatchUID')];
    if (!uid) return null;
    const saved = syncedManagerMatches.get(lastDockMatchId) === dockResultKey() && !interval;
    const started = !!interval || (isCountdown ? timer !== countdownStartTime && timer > 0 : timer > 0) || half !== (getHalvesArray()[0] || '1st') || dockHasResult();
    const penalty = getDockPenaltyResult();
    return {
        id: lastDockMatchId, unique_id: uid, field: row[header.indexOf('MatchField')] || '', on: !manualMatch && started && !saved,
        scoreA: masterTeamA.score, scoreB: masterTeamB.score, penaltyA: penalty ? penalty.A : null, penaltyB: penalty ? penalty.B : null,
        half, colorA: masterTeamA.color1, colorB: masterTeamB.color1, clock: { run: !!interval, sec: timer, down: !!isCountdown }
    };
};
const tmLiveTick = async () => {
    const now = Date.now();
    if (tmLiveBusy || now < tmLiveWait) return;
    const state = tmLiveState();
    if (!state) return;
    const { clock, ...rest } = state;
    const key = JSON.stringify({ ...rest, run: clock.run, down: clock.down, sec: clock.run ? null : clock.sec });
    const expected = tmLiveClock ? tmLiveClock.sec + (clock.run ? (clock.down ? -1 : 1) * Math.round((now - tmLiveAt) / 1000) : 0) : null;
    const moved = clock.run && (expected === null || Math.abs(expected - clock.sec) > 2);
    if (key === tmLiveKey && !moved && (!state.on || now - tmLiveAt < 30000)) return;
    if (!state.on && !tmLiveKey) { tmLiveKey = key; return; } // nothing was on air and nothing is
    tmLiveBusy = true;
    try {
        const url = (document.getElementById('localManagerUrlInput')?.value || localStorage.getItem('localManagerUrl') || 'http://127.0.0.1:8765').trim().replace(/\/+$/, '').replace(':8080', ':8765');
        const res = await fetch(`${url}/api/live`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(state), signal: AbortSignal.timeout(4000) });
        if (!res.ok && res.status !== 404) throw new Error(`HTTP ${res.status}`);
        tmLiveKey = key; tmLiveClock = clock; tmLiveAt = now;
        tmLiveWait = res.status === 404 ? now + 60000 : 0; // an older TournamentManager, or another tournament is open there
    } catch (e) {
        tmLiveWait = Date.now() + 5000; // TournamentManager is closed: try again quietly
    } finally {
        tmLiveBusy = false;
    }
};
setInterval(tmLiveTick, 700);

// The same for a tournament kept on the website: undo, reset, penalties and the half also reach it, not only the + and - buttons.
let jzSeen = '';
setInterval(() => {
    if (!jamornzConnection || dataSourceMode !== 'jamornz' || manualMatch || !lastDockMatchId || isApplyingMatch) return;
    const now = `${lastDockMatchId}:${dockResultKey()}:${half}`, same = now === jzSeen, sameMatch = jzSeen.startsWith(`${lastDockMatchId}:`);
    jzSeen = now;
    if (!same && sameMatch) syncJamornzMatch('live');
}, 700);


// TournamentManager logos: the feed gives LogoA / LogoB as paths inside its TeamLogos folder, plus the
// folder itself (logoRoot). Each logo is loaded once per feed load: the OBS Image source gets the real
// file (TournamentManager on this computer) or a written copy, and the Dock preview / web logo sources
// get a small copy. A logo that TournamentManager does not have stays empty (team initials).
let tmLogoMap = new Map(); // feed logo value -> { path, src }
let tmLogosLoaded = false;
const isTournamentManagerLogoValue = (value) => {
    const v = String(value || '').trim();
    return !!v && !/^(https?:|data:|blob:)/i.test(v) && !/^([a-z]:[\\/]|\/)/i.test(v);
};
const loadTournamentManagerLogos = async (data, baseUrl) => {
    const headers = Array.isArray(data.headers) ? data.headers : [];
    const cols = ['LogoA', 'LogoB'].map(name => headers.indexOf(name)).filter(i => i !== -1);
    const values = new Set();
    (data.rows || []).forEach(row => cols.forEach(i => {
        const v = String(row?.[i] ?? '').trim();
        if (isTournamentManagerLogoValue(v)) values.add(v);
    }));
    let isLocal = false;
    try { isLocal = ['127.0.0.1', 'localhost', '[::1]'].includes(new URL(baseUrl).hostname); } catch (e) { isLocal = false; }
    const root = isLocal ? String(data.logoRoot || '').replace(/\\/g, '/').replace(/\/+$/, '') : '';
    const next = new Map();
    let missing = 0;
    await Promise.all([...values].map(async (value) => {
        const rel = value.replace(/\\/g, '/').replace(/^\/+/, '');
        const url = `${baseUrl}/TeamLogos/${rel.split('/').map(encodeURIComponent).join('/')}`;
        try {
            const src = await logoUrlToDataUrl(url, 'no-store');
            next.set(value, { path: root ? `${root}/${rel}` : '', src });
        } catch (e) {
            missing += 1;
            console.warn('[Logo] TournamentManager logo not found:', value, e);
        }
    }));
    tmLogoMap = next;
    tmLogosLoaded = true;
    return { found: next.size, missing };
};
// { path, src } for a TournamentManager logo, { missing: true } when TournamentManager has no such file
// (and no logo with that name was added to the Dock by hand), null when the logo is not from TournamentManager.
const getTournamentManagerLogo = (value) => {
    if (dataSourceMode !== 'tournamentManager' || !tmLogosLoaded || !isTournamentManagerLogoValue(value)) return null;
    const found = tmLogoMap.get(String(value).trim());
    if (found) return found;
    return resolveCachedLogo(value) || isLibraryLogo(value) || teamLibrary.usesFile(value) ? null : { missing: true };
};

const fetchTournamentManagerFeed = async () => {
    const urlInput = document.getElementById('localManagerUrlInput');
    const dateSelect = document.getElementById('localManagerDateSelect');
    const fieldSelect = document.getElementById('localManagerFieldSelect');
    const statusDiv = document.getElementById('localManagerConnectionStatus');

    let rawUrl = (urlInput?.value || localStorage.getItem('localManagerUrl') || 'http://127.0.0.1:8765').trim().replace(/\/+$/, '');
    if (rawUrl.includes(':8080')) {
        rawUrl = rawUrl.replace(':8080', ':8765');
        if (urlInput) urlInput.value = rawUrl;
    }
    const baseUrl = rawUrl || 'http://127.0.0.1:8765';
    const dateVal = dateSelect?.value || localStorage.getItem('localManagerDate') || 'all';
    const fieldVal = fieldSelect?.value || localStorage.getItem('localManagerField') || 'all';

    localStorage.setItem('localManagerUrl', baseUrl);
    localStorage.setItem('localManagerDate', dateVal);
    localStorage.setItem('localManagerField', fieldVal);

    if (statusDiv) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = 'rgba(2, 132, 199, 0.2)';
        statusDiv.style.border = '1px solid #0284c7';
        statusDiv.style.color = '#38bdf8';
        statusDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังเชื่อมต่อ Tournament Manager...';
    }

    try {
        const queryParams = new URLSearchParams();
        if (fieldVal !== 'all') queryParams.set('field', fieldVal);
        if (dateVal !== 'all') queryParams.set('date', dateVal);

        const feedUrl = `${baseUrl}/api/dock-feed?${queryParams.toString()}`;
        const res = await fetch(feedUrl);
        if (!res.ok) throw new Error(`ไม่สามารถเชื่อมต่อได้ (HTTP ${res.status})`);
        const data = await res.json();

        if (!data.ok || !data.rows) throw new Error('รูปแบบข้อมูลจาก Tournament Manager ไม่ถูกต้อง');

        localManagerFeedData = data;

        // Auto populate date select if available
        if (data.dates && data.dates.length && dateSelect) {
            const currentSelected = dateSelect.value;
            dateSelect.innerHTML = '<option value="all">ทุกวัน (All Dates)</option>' +
                data.dates.map(d => `<option value="${d}">${d}</option>`).join('');
            if (data.dates.includes(currentSelected) || currentSelected === 'all') {
                dateSelect.value = currentSelected;
            }
        }

        // Build sheetData: [headers, ...rows]
        sheetData = [data.headers, ...data.rows];

        let logoSummary = null;
        try {
            logoSummary = await loadTournamentManagerLogos(data, baseUrl);
        } catch (e) {
            console.warn('[Logo] TournamentManager logos could not be loaded', e);
        }

        // Build in-memory workbook for Display Table
        if (typeof XLSX !== 'undefined') {
            const ws = XLSX.utils.aoa_to_sheet(sheetData);
            window.currentWorkbook = {
                SheetNames: ['Tournament'],
                Sheets: { 'Tournament': ws }
            };
        }

        if (statusDiv) {
            statusDiv.style.background = 'rgba(16, 185, 129, 0.2)';
            statusDiv.style.border = '1px solid #10b981';
            statusDiv.style.color = '#34d399';
            statusDiv.innerHTML = `<i class="fas fa-check-circle"></i> เชื่อมต่อสำเร็จ! โหลดตาราง ${data.rows.length} คู่${logoSummary ? ` · โลโก้ทีม ${logoSummary.found} ไฟล์${logoSummary.missing ? ` (ไม่พบ ${logoSummary.missing})` : ''}` : ''}`;
        }

        showToast(`เชื่อมต่อ Tournament Manager สำเร็จ (${data.rows.length} คู่)`, 'success');

        if (sheetData.length > 1) {
            // Refreshing keeps the Match ID that was set (the loaded match, then the last saved one);
            // it starts at the first match only when that ID is not in the new data.
            const ids = sheetData.slice(1).map(r => parseInt(r[0])).filter(n => !isNaN(n));
            const wanted = [lastDockMatchId, parseInt(localStorage.getItem('tmLastMatchId')), parseInt(elements.matchID?.value)]
                .find(n => !isNaN(n) && n > 0 && ids.includes(n));
            const keepId = wanted !== undefined ? wanted : sheetData[1][0];
            if (elements.matchID) {
                elements.matchID.min = 1;
                elements.matchID.max = Math.max(...ids, sheetData.length - 1);
                elements.matchID.value = keepId;
            }
            const pcBtn = document.getElementById('pcMatchIdBtn');
            if (pcBtn) pcBtn.textContent = keepId;
            applyMatch();
        }
    } catch (err) {
        console.error('Local Tournament Manager fetch error:', err);
        if (statusDiv) {
            statusDiv.style.background = 'rgba(239, 68, 68, 0.2)';
            statusDiv.style.border = '1px solid #ef4444';
            statusDiv.style.color = '#f87171';
            statusDiv.innerHTML = `<i class="fas fa-times-circle"></i> ข้อผิดพลาด: ${err.message}`;
        }
        showToast(`เชื่อมต่อไม่สำเร็จ: ${err.message}`, 'error');
    }
};
window.fetchTournamentManagerFeed = fetchTournamentManagerFeed;

// Penalty result to save with a match. A match decided in normal time saves only the main score (null penalty).
// A draw saves the penalty shootout from the Dock's penalty panel; if that panel has no kicks, the Score 2 card.
const getDockPenaltyResult = () => {
    if (Number(masterTeamA.score) !== Number(masterTeamB.score)) return null;
    try {
        const frame = document.getElementById('penaltyShootoutFrame');
        const read = frame && frame.getAttribute('src') && frame.contentWindow && frame.contentWindow.getDockShootoutResult;
        const shootout = typeof read === 'function' ? read() : null;
        if (shootout && shootout.kicks > 0) return { A: Number(shootout.A) || 0, B: Number(shootout.B) || 0, from: 'shootout' };
    } catch (e) {
        console.warn('[Penalty] shootout panel could not be read', e);
    }
    const a = Number(masterTeamA.score2) || 0;
    const b = Number(masterTeamB.score2) || 0;
    if (a > 0 || b > 0) return { A: a, B: b, from: 'score2' };
    return null;
};
window.getDockPenaltyResult = getDockPenaltyResult;
// What the Dock would save for this match. The penalty shootout counts too, so a 0-0 match decided on
// penalties still asks to be saved before moving to another match.
function dockResultKey() {
    const pen = getDockPenaltyResult();
    return `${masterTeamA.score}-${masterTeamB.score}-${pen ? pen.A + '-' + pen.B : 'x'}`;
}
function dockHasResult() {
    if (manualMatch) return false; // this score is not the loaded match's
    return masterTeamA.score > 0 || masterTeamB.score > 0 || masterTeamA.score2 > 0 || masterTeamB.score2 > 0 || !!getDockPenaltyResult();
}
// New match: clear the penalty panel (the last match's shootout was read above, before this runs).
function clearPenaltyPanelForNewMatch() {
    try {
        const frame = document.getElementById('penaltyShootoutFrame');
        const clear = frame && frame.getAttribute('src') && frame.contentWindow && frame.contentWindow.clearShootoutsForNewMatch;
        if (typeof clear === 'function') clear();
    } catch (e) {
        console.warn('[Penalty] could not clear the panel for the new match', e);
    }
}
window.getDockMatchIds = () => (sheetData || []).slice(1).map(r => parseInt(r && r[0])).filter(n => !isNaN(n));

async function syncScoreToTournamentManager(targetMatchId, askConfirm = false) {
    const id = targetMatchId !== undefined ? targetMatchId : parseInt(elements.matchID.value);
    if (!id || !sheetData.length) return false;
    if (manualMatch) {
        showToast('คู่นี้กรอกทีมเอง จึงไม่ส่งคะแนน กด "โหลด" คู่จากตารางก่อน', 'error');
        return false;
    }

    const header = sheetData[0] || [];
    const matchRow = sheetData.slice(1).find(r => parseInt(r[0]) === id);
    if (!matchRow) return false;

    const get = key => matchRow[header.indexOf(key)] || '';
    const fieldMatch = String(get('MatchField') || get('label3') || '').match(/\d+/);
    const fieldVal = fieldMatch ? parseInt(fieldMatch[0]) : 1;
    const orderMatch = String(get('MatchOrder') || get('label2') || '').match(/\d+/);
    const orderVal = orderMatch ? parseInt(orderMatch[0]) : id;
    const dateVal = get('MatchDate') || get('label1') || (document.getElementById('localManagerDateSelect')?.value !== 'all' ? document.getElementById('localManagerDateSelect')?.value : '') || localStorage.getItem('localManagerDate') || '';
    const uniqueId = get('MatchUID') || '';

    const urlInput = document.getElementById('localManagerUrlInput');
    let rawUrl = (urlInput?.value || localStorage.getItem('localManagerUrl') || 'http://127.0.0.1:8765').trim().replace(/\/+$/, '');
    if (rawUrl.includes(':8080')) rawUrl = rawUrl.replace(':8080', ':8765');
    const baseUrl = rawUrl || 'http://127.0.0.1:8765';

    const currentKey = dockResultKey();

    const penalty = getDockPenaltyResult();
    const penaltyText = penalty ? ` (จุดโทษ ${penalty.A}-${penalty.B})` : '';

    if (askConfirm) {
        const ok = confirm(`คู่นี้ยังไม่ได้ส่งคะแนนเข้า Tournament Manager!\n\nต้องการอัปเดตคะแนน (${masterTeamA.name} ${masterTeamA.score} - ${masterTeamB.score} ${masterTeamB.name}${penaltyText}) เข้าสู่ระบบหรือไม่?`);
        if (!ok) return false;
    }

    try {
        const payload = {
            id: id,
            matchId: id,
            unique_id: uniqueId,
            order: orderVal,
            field: fieldVal,
            date: dateVal,
            scoreA: masterTeamA.score,
            scoreB: masterTeamB.score,
            penaltyA: penalty ? penalty.A : null,
            penaltyB: penalty ? penalty.B : null,
            status: 'finished'
        };

        const res = await fetch(`${baseUrl}/api/save-score`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            const errJson = await res.json().catch(() => ({}));
            throw new Error(errJson.message || `HTTP ${res.status}`);
        }

        syncedManagerMatches.set(id, currentKey);
        showToast(`⚡ บันทึกคะแนนคู่ที่ ${orderVal}${penaltyText} เข้า Tournament Manager เรียบร้อย!`, 'success');
        return true;
    } catch (err) {
        console.error('Failed to sync score to Tournament Manager:', err);
        showToast(`ส่งคะแนนไม่สำเร็จ: ${err.message}`, 'error');
        return false;
    }
}
window.syncScoreToTournamentManager = syncScoreToTournamentManager;
const handleDataSourceAction = () => {
    if (dataSourceMode === 'gsheet') {
        fetchGoogleSheet();
    } else if (dataSourceMode === 'jamornz') {
        fetchJamornzTournament();
    } else if (dataSourceMode === 'tournamentManager') {
        fetchTournamentManagerFeed();
    } else {
        handleExcel();
    }
};

const setDataSourceMode = (mode) => {
    dataSourceMode = mode;
    localStorage.setItem('dataSourceMode', mode);

    const isGSheet = mode === 'gsheet';
    const isJamornz = mode === 'jamornz';
    const isTournamentManager = mode === 'tournamentManager';
    const gsheetSettings = document.getElementById('gsheetSettings');
    const jamornzSettings = document.getElementById('jamornzSettings');
    const tournamentManagerSettings = document.getElementById('tournamentManagerSettings');
    const excelSettings = document.getElementById('excelSettings'); // V2.9.2

    if (gsheetSettings) gsheetSettings.style.display = isGSheet ? 'block' : 'none';
    if (jamornzSettings) jamornzSettings.style.display = isJamornz ? 'block' : 'none';
    if (tournamentManagerSettings) tournamentManagerSettings.style.display = isTournamentManager ? 'block' : 'none';
    // "Confirm score" only applies to Tournament Manager (Local).
    const syncScoreButton = document.getElementById('syncScoreBtn');
    if (syncScoreButton) syncScoreButton.style.display = isTournamentManager || isJamornz ? 'inline-flex' : 'none';
    if (excelSettings) excelSettings.style.display = (isGSheet || isJamornz || isTournamentManager) ? 'none' : 'block';

    const trans = translations[currentLang];

    if (isTournamentManager) {
        elements.excelBtn.innerHTML = `<i class="fas fa-desktop" style="color: #10b981;"></i> <span>โหลด Tournament Manager</span>`;
    } else if (isJamornz) {
        elements.excelBtn.innerHTML = `<i class="fas fa-globe" style="color: #38bdf8;"></i> <span>โหลด Jamornz</span>`;
    } else if (isGSheet) {
        elements.excelBtn.innerHTML = `<i class="fas fa-cloud-download-alt"></i> <span data-lang="loadFromGoogleSheet">${trans.loadFromGoogleSheet || "Fetch GS"}</span>`;
    } else {
        elements.excelBtn.innerHTML = `<i class="fas fa-file-excel"></i> <span data-lang="excel">${trans.excel}</span>`;
    }
};

// V2.9.2: Copy Excel Column List
window.copyExcelColumns = () => {
    const list = document.getElementById('excelColumnList');
    if (list) {
        list.select();
        list.setSelectionRange(0, 99999);
        // Replace ", " with "\t" for Excel column pasting
        const textToCopy = list.value.replace(/, /g, '\t');
        navigator.clipboard.writeText(textToCopy).then(() => {
            showToast(translations[currentLang].toastCopied, 'success');
        });
    }
};

const copyDetails = () => {
    const template = localStorage.getItem('detailsText') || '';
    if (!template.trim()) return showToast(translations[currentLang].toastNoTextToCopy, 'error');
    let teamAName = masterTeamA.name.replace(/\//g, ' ');
    let teamBName = masterTeamB.name.replace(/\//g, ' ');
    const filled = template
        .replace(/<TeamA>/gi, teamAName)
        .replace(/<TeamB>/gi, teamBName)
        .replace(/<label1>/gi, elements.label1.textContent)
        .replace(/<label2>/gi, elements.label2.textContent)
        .replace(/<label3>/gi, elements.label3.textContent)
        .replace(/<label4>/gi, elements.label4.textContent)
        .replace(/<label5>/gi, elements.label5.textContent)
        .replace(/<score_team_a>/gi, masterTeamA.score)
        .replace(/<score_team_b>/gi, masterTeamB.score)
        .replace(/<score2_team_a>/gi, masterTeamA.score2)
        .replace(/<score2_team_b>/gi, masterTeamB.score2)
        .replace(/<time_counter>/gi, elements.timerText.textContent)
        .replace(/<half_text>/gi, elements.halfText.textContent);
    navigator.clipboard.writeText(filled).then(() => showToast(translations[currentLang].toastCopied, 'info')).catch(err => showToast(translations[currentLang].toastCopyFailed, 'error'));
};

// ─── LabelAll (OBS Text Source Pattern Manager) ───────────────────────────
const DEFAULT_LABEL_ALL_TEMPLATE = '<label1> | <label2> | <label3>';

function getLabelValue(num) {
    const el = elements[`label${num}`];
    return el ? (el.textContent || '').trim() : '';
}

function formatLabelAllText() {
    const template = localStorage.getItem('labelAllTemplate') || DEFAULT_LABEL_ALL_TEMPLATE;
    const autoClean = localStorage.getItem('labelAllAutoClean') !== 'false';
    const teamAName = (masterTeamA && masterTeamA.name) ? masterTeamA.name.replace(/\//g, ' ') : '';
    const teamBName = (masterTeamB && masterTeamB.name) ? masterTeamB.name.replace(/\//g, ' ') : '';
    const scoreA = (masterTeamA && masterTeamA.score !== undefined) ? masterTeamA.score : 0;
    const scoreB = (masterTeamB && masterTeamB.score !== undefined) ? masterTeamB.score : 0;
    const score2A = (masterTeamA && masterTeamA.score2 !== undefined) ? masterTeamA.score2 : 0;
    const score2B = (masterTeamB && masterTeamB.score2 !== undefined) ? masterTeamB.score2 : 0;
    const timeVal = elements.timerText ? (elements.timerText.textContent || '') : '';
    const halfVal = elements.halfText ? (elements.halfText.textContent || '') : '';

    let res = template
        .replace(/<TeamA>/gi, teamAName)
        .replace(/<TeamB>/gi, teamBName)
        .replace(/<label1>/gi, getLabelValue(1))
        .replace(/<label2>/gi, getLabelValue(2))
        .replace(/<label3>/gi, getLabelValue(3))
        .replace(/<label4>/gi, getLabelValue(4))
        .replace(/<label5>/gi, getLabelValue(5))
        .replace(/<score_team_a>/gi, scoreA)
        .replace(/<score_team_b>/gi, scoreB)
        .replace(/<score2_team_a>/gi, score2A)
        .replace(/<score2_team_b>/gi, score2B)
        .replace(/<time_counter>/gi, timeVal)
        .replace(/<half_text>/gi, halfVal);

    // Dynamic extraction for any column header in sheetData
    if (currentLoadedHeaders && currentLoadedMatch && Array.isArray(currentLoadedHeaders)) {
        currentLoadedHeaders.forEach((colName, idx) => {
            if (!colName) return;
            const val = (currentLoadedMatch[idx] !== undefined && currentLoadedMatch[idx] !== null) ? String(currentLoadedMatch[idx]).trim() : '';
            const escaped = String(colName).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            res = res.replace(new RegExp(`<${escaped}>`, 'gi'), val);
        });
    }

    if (autoClean) {
        // 1. Remove empty brackets/parentheses left over from empty tags
        res = res.replace(/\(\s*\)/g, ' ').replace(/\[\s*\]/g, ' ');

        // 2. Collapse consecutive separator sequences, e.g. " |  | " -> " | "
        res = res.replace(/(\s*([\|\-•·/—–])\s*)+/g, (match, p1, lastSep) => ` ${lastSep} `);

        // 3. Trim leading separators and whitespace
        res = res.replace(/^[\s\|\-•·/,\:—–]+/, '');

        // 4. Trim trailing separators and whitespace
        res = res.replace(/[\s\|\-•·/,\:—–]+$/, '');

        // 5. Clean duplicate spaces
        res = res.replace(/[ \t]+/g, ' ').trim();
    }

    return res;
}

function updateLabelAllPreview() {
    const preview = document.getElementById('labelAllLivePreview');
    if (!preview) return;
    const formatted = formatLabelAllText();
    preview.textContent = formatted || '(ว่าง / Empty)';
}

function updateObsLabelAll() {
    const formatted = formatLabelAllText();
    setText('LabelAll', formatted);
    setText('label_all', formatted);
    updateLabelAllPreview();
    return formatted;
}

function renderLabelAllDataColumns() {
    const activeMatchIdEl = document.getElementById('labelAllActiveMatchId');
    if (activeMatchIdEl) {
        activeMatchIdEl.textContent = elements.matchID ? elements.matchID.value : '1';
    }
    for (let i = 1; i <= 5; i++) {
        const valEl = document.getElementById(`labelAllVal${i}`);
        const el = elements[`label${i}`];
        if (valEl) {
            valEl.textContent = el ? (el.textContent || '(ว่าง)') : '(ว่าง)';
        }
    }

    // Render other data columns from sheetData[0] if available
    const extraColsContainer = document.getElementById('labelAllExtraColumnsContainer');
    if (extraColsContainer && sheetData && sheetData.length > 0 && Array.isArray(sheetData[0])) {
        const headers = sheetData[0];
        const standardCols = ['matchid', 'match id', 'id', 'teama', 'teamb', 'colora', 'colorb', 'colora2', 'colorb2', 'logoa', 'logob', 'label1', 'label2', 'label3', 'label4', 'label5'];
        const extraHeaders = headers.filter(h => h && !standardCols.includes(String(h).toLowerCase().trim()));

        if (extraHeaders.length > 0) {
            extraColsContainer.innerHTML = '';
            extraHeaders.forEach(col => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn-secondary';
                btn.style.cssText = 'padding: 3px 8px; font-size: 0.76rem; background: rgba(16, 185, 129, 0.15); border-color: rgba(16, 185, 129, 0.35); color: #6ee7b7;';
                btn.textContent = `+ <${col}>`;
                btn.title = `แทรกแท็กคอลัมน์ <${col}> จากตารางข้อมูล`;
                btn.onclick = () => insertLabelAllTag(`<${col}>`);
                extraColsContainer.appendChild(btn);
            });
            const wrap = document.getElementById('labelAllExtraColumnsWrapper');
            if (wrap) wrap.style.display = 'block';
        } else {
            const wrap = document.getElementById('labelAllExtraColumnsWrapper');
            if (wrap) wrap.style.display = 'none';
        }
    }
}

function syncLabelAllCheckboxesFromPattern() {
    const pattern = localStorage.getItem('labelAllTemplate') || DEFAULT_LABEL_ALL_TEMPLATE;
    for (let i = 1; i <= 5; i++) {
        const chk = document.getElementById(`labelAllInclude${i}`);
        if (chk) {
            chk.checked = pattern.includes(`<label${i}>`);
        }
    }
}

function buildLabelAllPatternFromCheckboxes() {
    const selected = [];
    for (let i = 1; i <= 5; i++) {
        const chk = document.getElementById(`labelAllInclude${i}`);
        if (chk && chk.checked) {
            selected.push(`<label${i}>`);
        }
    }
    const sepSelect = document.getElementById('labelAllSeparatorSelect');
    const sep = sepSelect ? sepSelect.value : ' | ';
    const pattern = selected.join(sep);
    const patternInput = document.getElementById('labelAllPatternInput');
    if (patternInput) {
        patternInput.value = pattern;
        localStorage.setItem('labelAllTemplate', pattern);
        updateLabelAllPreview();
    }
}
window.buildLabelAllPatternFromCheckboxes = buildLabelAllPatternFromCheckboxes;

function loadLabelAllSettings() {
    const patternInput = document.getElementById('labelAllPatternInput');
    if (patternInput) {
        patternInput.value = localStorage.getItem('labelAllTemplate') || DEFAULT_LABEL_ALL_TEMPLATE;
    }
    const cleanCheck = document.getElementById('labelAllAutoCleanCheck');
    if (cleanCheck) {
        cleanCheck.checked = localStorage.getItem('labelAllAutoClean') !== 'false';
    }
    syncLabelAllCheckboxesFromPattern();
    renderLabelAllDataColumns();
    updateLabelAllPreview();
}

function saveLabelAllSettings() {
    const patternInput = document.getElementById('labelAllPatternInput');
    if (patternInput) {
        localStorage.setItem('labelAllTemplate', patternInput.value);
    }
    const cleanCheck = document.getElementById('labelAllAutoCleanCheck');
    if (cleanCheck) {
        localStorage.setItem('labelAllAutoClean', cleanCheck.checked ? 'true' : 'false');
    }
    const formatted = updateObsLabelAll();
    const trans = translations[currentLang] || translations.en;
    showToast(trans.toastLabelAllSaved || 'บันทึกแพทเทิร์น LabelAll และส่งไปยัง OBS แล้ว!', 'success');
}

function copyLabelAllText() {
    const text = formatLabelAllText();
    if (!text.trim()) {
        const trans = translations[currentLang] || translations.en;
        return showToast(trans.toastNoTextToCopy || 'ไม่มีข้อความที่จะคัดลอก', 'error');
    }
    navigator.clipboard.writeText(text).then(() => {
        const trans = translations[currentLang] || translations.en;
        showToast(trans.toastCopied || 'คัดลอกสำเร็จ', 'info');
    }).catch(() => {
        const trans = translations[currentLang] || translations.en;
        showToast(trans.toastCopyFailed || 'คัดลอกไม่สำเร็จ', 'error');
    });
}

window.insertLabelAllTag = (tagCode) => {
    const textarea = document.getElementById('labelAllPatternInput');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const after = text.substring(end, text.length);

    textarea.value = before + tagCode + after;
    textarea.selectionStart = textarea.selectionEnd = start + tagCode.length;
    textarea.focus();

    localStorage.setItem('labelAllTemplate', textarea.value);
    updateLabelAllPreview();
};

window.applyLabelAllPreset = (presetText) => {
    const textarea = document.getElementById('labelAllPatternInput');
    if (!textarea) return;
    textarea.value = presetText;
    localStorage.setItem('labelAllTemplate', presetText);
    updateLabelAllPreview();
};

window.formatLabelAllText = formatLabelAllText;
window.updateObsLabelAll = updateObsLabelAll;
window.copyLabelAllText = copyLabelAllText;
window.saveLabelAllSettings = saveLabelAllSettings;
window.loadLabelAllSettings = loadLabelAllSettings;

// ─── YouTube long-live timestamps / description builder ────────────────────
let youtubeTimerInterval = null;
let isYoutubeConfirming = false;

const getLatestYoutubeMatchId = () => {
    try {
        const list = JSON.parse(localStorage.getItem('youtubeTimestamps') || '[]');
        for (let i = list.length - 1; i >= 0; i--) {
            const item = list[i];
            if (!item) continue;
            if (item.matchId !== undefined && item.matchId !== null && item.matchId !== '' && item.matchId !== 0) {
                return item.matchId;
            }
            if (item.pairLabel) {
                const numMatch = String(item.pairLabel).match(/\d+/);
                if (numMatch) return numMatch[0];
                return item.pairLabel;
            }
        }
    } catch (e) {
        console.error(e);
    }
    return null;
};

const updateYoutubeButtonLabel = (explicitMatchId = null) => {
    const button = document.getElementById('youtubeConfirmBtn');
    if (!button) return;

    let matchId = explicitMatchId;
    if (matchId === null || matchId === undefined) {
        matchId = getLatestYoutubeMatchId();
    }

    const badgeText = (matchId !== null && matchId !== undefined && matchId !== '') ? `(${matchId}) ` : '';
    const content = `<i class="fab fa-youtube"></i> ${badgeText}YouTube`;

    button.setAttribute('data-normal-html', content);
    if (!isYoutubeConfirming) {
        button.innerHTML = content;
    }
};

const applyYoutubeAnnouncementEnabled = enabled => {
    const checkbox = document.getElementById('youtubeAnnouncementEnabled');
    const button = document.getElementById('youtubeConfirmBtn');
    const track = document.getElementById('youtubeAnnouncementSwitch');
    const knob = document.getElementById('youtubeAnnouncementKnob');
    if (checkbox) checkbox.checked = enabled;
    if (button) button.style.display = enabled ? 'inline-flex' : 'none';
    if (track) track.style.background = enabled ? '#dc2626' : '#475569';
    if (knob) knob.style.transform = enabled ? 'translateX(22px)' : 'translateX(0)';
    if (enabled) updateYoutubeButtonLabel();
};

const getYoutubeTimerState = () => JSON.parse(localStorage.getItem('youtubeTimerState') || '{"base":0,"startedAt":null,"running":false}');

const getYoutubeElapsed = () => {
    const state = getYoutubeTimerState();
    return Math.max(0, Number(state.base) || 0) + (state.running && state.startedAt ? Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000)) : 0);
};

const formatYoutubeTime = seconds => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return h > 0 ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const updateYoutubeTimerDisplay = () => {
    const display = document.getElementById('youtubeTimerDisplay');
    if (display) display.textContent = formatYoutubeTime(getYoutubeElapsed());
};

const startYoutubeTimer = () => {
    const state = getYoutubeTimerState();
    if (!state.running) localStorage.setItem('youtubeTimerState', JSON.stringify({ base: Number(state.base) || 0, startedAt: Date.now(), running: true }));
    clearInterval(youtubeTimerInterval);
    youtubeTimerInterval = setInterval(updateYoutubeTimerDisplay, 1000);
    updateYoutubeTimerDisplay();
};

const pauseYoutubeTimer = () => {
    localStorage.setItem('youtubeTimerState', JSON.stringify({ base: getYoutubeElapsed(), startedAt: null, running: false }));
    clearInterval(youtubeTimerInterval);
    youtubeTimerInterval = null;
    updateYoutubeTimerDisplay();
};

const resetYoutubeTimer = () => {
    if (!confirm('รีเซ็ตเวลาและรายการ Timestamp ของ YouTube ทั้งหมดหรือไม่?')) return;
    clearInterval(youtubeTimerInterval);
    youtubeTimerInterval = null;
    localStorage.setItem('youtubeTimerState', JSON.stringify({ base: 0, startedAt: null, running: false }));
    localStorage.setItem('youtubeTimestamps', '[]');
    renderYoutubeTimestamps();
    updateYoutubeTimerDisplay();
    updateYoutubeButtonLabel();
};

const fillYoutubeTemplate = (template, time, customData = {}) => {
    const round = customData.round !== undefined ? customData.round : (elements.label1?.textContent || '').trim();
    const pairLabel = customData.pairLabel !== undefined ? customData.pairLabel : (elements.label2?.textContent || '').trim();
    const teamA = customData.teamA !== undefined ? customData.teamA : (masterTeamA?.name || '').replace(/\//g, ' ').replace(/\s+/g, ' ').trim();
    const teamB = customData.teamB !== undefined ? customData.teamB : (masterTeamB?.name || '').replace(/\//g, ' ').replace(/\s+/g, ' ').trim();
    const label3 = elements.label3?.textContent || '';
    const label4 = elements.label4?.textContent || '';
    const label5 = elements.label5?.textContent || '';

    return (template || '<youtube_time> <label2> <TeamA> VS <TeamB>')
        .replace(/<youtube_time>/gi, time)
        .replace(/<TeamA>\s*VS\s*<TeamB>/gi, `${teamA} VS ${teamB}`)
        .replace(/<TeamA>/gi, teamA)
        .replace(/<TeamB>/gi, teamB)
        .replace(/<label1>/gi, round)
        .replace(/<label2>/gi, pairLabel)
        .replace(/<label3>/gi, label3)
        .replace(/<label4>/gi, label4)
        .replace(/<label5>/gi, label5)
        .replace(/[ \t]+/g, ' ')
        .trim();
};

const renderYoutubeTimestamps = () => {
    const list = JSON.parse(localStorage.getItem('youtubeTimestamps') || '[]');
    const output = document.getElementById('youtubeTimestampList');
    if (!output) return;

    if (!list.length) {
        output.value = '';
        return;
    }

    let result = '';
    let currentRound = null;

    list.forEach(item => {
        if (!item) return;

        // รองรับข้อมูลเดิมที่มีเฉพาะ round text
        if (!item.matchId && item.round && item.text === item.round) {
            if (result) result += '\n\n';
            result += item.round;
            currentRound = item.round;
            return;
        }

        const round = (item.round || '').trim();
        // หากเปลี่ยนรอบ ให้เว้นบรรทัดใหม่ และขึ้นชื่อรอบ
        if (round && round !== currentRound) {
            if (result) result += '\n\n';
            result += round;
            currentRound = round;
        }

        const line = item.text || `${item.timeFormatted || formatYoutubeTime(item.seconds || 0)} ${item.pairLabel || ''} ${item.teamA || ''} VS ${item.teamB || ''}`.replace(/[ \t]+/g, ' ').trim();
        result += '\n' + line;
    });

    output.value = result.trim();
};

const triggerYoutubeCooldown = (button) => {
    if (!button) return;
    isYoutubeConfirming = true;
    button.disabled = true;
    button.style.opacity = '0.7';
    button.style.filter = 'grayscale(40%)';
    button.innerHTML = '<i class="fas fa-check"></i> บันทึกแล้ว';

    setTimeout(() => {
        isYoutubeConfirming = false;
        button.disabled = false;
        button.style.opacity = '1';
        button.style.filter = 'none';
        button.innerHTML = button.getAttribute('data-normal-html') || '<i class="fab fa-youtube"></i> YouTube';
    }, 2500);
};

const confirmYoutubeTimestamp = () => {
    if (isYoutubeConfirming) {
        showToast('กำลังบันทึกเวลา กรุณารอสักครู่ (ป้องกันการกดซ้ำ)', 'warning');
        return;
    }

    const button = document.getElementById('youtubeConfirmBtn');
    const seconds = getYoutubeElapsed();
    const time = formatYoutubeTime(seconds);
    const template = localStorage.getItem('youtubeLineTemplate') || '<youtube_time> <label2> <TeamA> VS <TeamB>';
    const list = JSON.parse(localStorage.getItem('youtubeTimestamps') || '[]');

    const round = (elements.label1?.textContent || '').trim() || 'รอบการแข่งขัน';
    const pairLabel = (elements.label2?.textContent || '').trim();
    const matchId = parseInt(elements.matchID?.value) || 0;
    const teamA = (masterTeamA?.name || '').replace(/\//g, ' ').replace(/\s+/g, ' ').trim();
    const teamB = (masterTeamB?.name || '').replace(/\//g, ' ').replace(/\s+/g, ' ').trim();

    // ── ตรวจสอบข้อมูลซ้ำ (Duplicate Detection) ──
    const existingIndex = list.findIndex(item => {
        if (!item) return false;
        const sameRound = (item.round || '').trim().toLowerCase() === round.toLowerCase();
        const sameMatchId = matchId > 0 && item.matchId === matchId;
        const sameTeams = teamA && teamB && item.teamA === teamA && item.teamB === teamB;
        const samePair = pairLabel && item.pairLabel && item.pairLabel.toLowerCase() === pairLabel.toLowerCase();
        
        return sameRound && (sameMatchId || sameTeams || samePair);
    });

    if (existingIndex !== -1) {
        const existing = list[existingIndex];
        const existingTime = existing.timeFormatted || formatYoutubeTime(existing.seconds || 0);
        const matchTitle = `${existing.round} - ${existing.pairLabel || ('คู่ที่ ' + existing.matchId)}: ${existing.teamA || teamA} VS ${existing.teamB || teamB}`;

        const wantsUpdate = confirm(
            `⚠️ แมตช์นี้ถูกบันทึก Timestamp ไปแล้ว!\n\n` +
            `แมตช์: ${matchTitle}\n` +
            `เวลาเดิมที่บันทึก: ${existingTime}\n` +
            `เวลาปัจจุบัน: ${time}\n\n` +
            `คุณต้องการ "อัปเดตเป็นเวลาใหม่" หรือไม่?\n` +
            `• [ ตกลง / OK ]: แก้ไขเวลาเดิมเป็น ${time} (ไม่สร้างแถวซ้ำ)\n` +
            `• [ ยกเลิก / Cancel ]: ข้าม ไม่ทำการเปลี่ยนแปลงใดๆ`
        );

        if (!wantsUpdate) {
            showToast('ยกเลิก ไม่บันทึกซ้ำ (ข้อมูลเดิมยังคงอยู่)', 'info');
            return;
        }

        // อัปเดตข้อมูลในตำแหน่งเดิม
        list[existingIndex].seconds = seconds;
        list[existingIndex].timeFormatted = time;
        list[existingIndex].round = round;
        list[existingIndex].pairLabel = pairLabel || list[existingIndex].pairLabel;
        list[existingIndex].teamA = teamA || list[existingIndex].teamA;
        list[existingIndex].teamB = teamB || list[existingIndex].teamB;
        list[existingIndex].matchId = matchId || list[existingIndex].matchId;
        list[existingIndex].text = fillYoutubeTemplate(template, time, { round, pairLabel, teamA, teamB, matchId });

        localStorage.setItem('youtubeTimestamps', JSON.stringify(list));
        renderYoutubeTimestamps();
        updateYoutubeButtonLabel(matchId || existing.matchId);
        showToast(`อัปเดตเวลา ${pairLabel || ('คู่ที่ ' + matchId)} เป็น ${time} เรียบร้อยแล้ว`, 'success');
        triggerYoutubeCooldown(button);
        return;
    }

    // ── บันทึกรายการใหม่ ──
    const newItem = {
        round,
        matchId,
        pairLabel,
        teamA,
        teamB,
        seconds,
        timeFormatted: time,
        text: fillYoutubeTemplate(template, time, { round, pairLabel, teamA, teamB, matchId })
    };

    list.push(newItem);
    localStorage.setItem('youtubeTimestamps', JSON.stringify(list));
    renderYoutubeTimestamps();
    updateYoutubeButtonLabel(matchId);
    showToast(`บันทึก ${time} [${pairLabel || ('คู่ที่ ' + matchId)}] ลง YouTube แล้ว`, 'success');
    triggerYoutubeCooldown(button);
};

// Starting the match clock: when the YouTube button's number is not the current Match ID (this match has
// no YouTube timestamp yet), ask before starting whether to save it now. Asked once per match.
let youtubeStartCheckedMatchId = null;
function checkYoutubeMatchBeforeStart(fromRemote = false) {
    if (localStorage.getItem('youtubeAnnouncementEnabled') !== 'true') return;
    const matchId = parseInt(elements.matchID?.value) || 0;
    if (!matchId || youtubeStartCheckedMatchId === matchId) return;
    youtubeStartCheckedMatchId = matchId;
    let list = [];
    try { list = JSON.parse(localStorage.getItem('youtubeTimestamps') || '[]'); } catch (e) {}
    if (list.some(item => item && Number(item.matchId) === matchId)) return;
    const latest = getLatestYoutubeMatchId();
    const pair = (elements.label2?.textContent || '').trim();
    const teams = `${(masterTeamA?.name || '').trim()} VS ${(masterTeamB?.name || '').trim()}`;
    if (fromRemote) {
        // Started from the phone: a dialog here would wait on the PC, so only warn.
        showToast(`⚠️ คู่ ${matchId} ยังไม่ได้บันทึก YouTube (ปุ่ม YouTube = ${latest ?? '-'})`, 'warning');
        return;
    }
    const ok = confirm(
        `⚠️ เลข YouTube (${latest ?? '-'}) ไม่ตรงกับ Match ID ปัจจุบัน (${matchId})\n\n` +
        `คู่นี้: ${pair ? pair + ' · ' : ''}${teams}\n` +
        `ยังไม่ได้บันทึกเวลาลง YouTube\n\n` +
        `• [ ตกลง / OK ]: บันทึก YouTube ของคู่นี้ แล้วเริ่มเวลา\n` +
        `• [ ยกเลิก / Cancel ]: เริ่มเวลาโดยไม่บันทึก`
    );
    if (ok) confirmYoutubeTimestamp();
}

const undoYoutubeTimestamp = () => {
    const list = JSON.parse(localStorage.getItem('youtubeTimestamps') || '[]');
    if (!list.length) {
        showToast('ไม่มีรายการ Timestamp ให้ลบ', 'warning');
        return;
    }

    const last = list[list.length - 1];
    const desc = last.text || `${last.pairLabel || ''} ${last.teamA || ''} VS ${last.teamB || ''}`;
    if (confirm(`คุณต้องการลบรายการล่าสุดนี้ใช่หรือไม่?\n\n"${desc}"`)) {
        list.pop();
        localStorage.setItem('youtubeTimestamps', JSON.stringify(list));
        renderYoutubeTimestamps();
        updateYoutubeButtonLabel();
        showToast('ลบรายการล่าสุดเรียบร้อยแล้ว', 'success');
    }
};

window.insertYoutubeTag = tag => {
    const input = document.getElementById('youtubeLineTemplate');
    if (!input) return;
    const start = input.selectionStart || input.value.length;
    const end = input.selectionEnd || input.value.length;
    input.value = input.value.slice(0, start) + tag + input.value.slice(end);
    input.focus();
    input.selectionStart = input.selectionEnd = start + tag.length;
};

// --- V2.9.6.2: teams entered by hand -----------------------------------------------------------
const teamOf = team => (team === 'A' ? masterTeamA : masterTeamB);
const teamLook = m => ({ color1: m.color1, color2: m.color2, color3: m.color3 || '', pattern: getKitPattern('', m.name) });
function followLibraryTeam(m) {
    if (m && m.name) teamLibrary.follow(m.name, teamLook(m));
}
// The logo as the library keeps it: a copy of the image when the Dock has one (a Tournament Manager or
// jamornz.com logo must still work with another Data Source), otherwise the file name in the logo folder.
const libraryLogoValue = (value) => {
    if (!value || isLibraryLogo(value)) return value || '';
    const tm = getTournamentManagerLogo(value);
    if (tm) return tm.src ? teamLibrary.addLogo(tm.src) : '';
    const cached = resolveCachedLogo(value);
    return /^data:/i.test(cached) ? teamLibrary.addLogo(cached) : value;
};
const saveToLibrary = (team) => {
    const m = teamOf(team);
    teamLibrary.save({ name: m.name, logoFile: libraryLogoValue(m.logoFile), ...teamLook(m) });
};
// From the phone: the previous saved team's logo is still on the card, so it is not saved for the new name.
const saveMobileTeam = (team, previous) => {
    const m = teamOf(team);
    if (!m.name) return;
    const known = teamLibrary.get(m.name);
    const logoFile = known ? known.logoFile : previous ? '' : libraryLogoValue(m.logoFile);
    teamLibrary.save({ name: m.name, logoFile, ...teamLook(m) });
};
function setManualMatch(on) {
    manualMatch = on;
    document.getElementById('mbManualNote')?.classList.toggle('is-on', on);
}
// Putting a different team on the card while scores are being sent to a tournament: ask first.
const confirmTeamChange = async () => {
    const source = jamornzConnection ? 'jamornz.com'
        : dataSourceMode === 'tournamentManager' && lastDockMatchId && sheetData.length ? 'Tournament Manager' : '';
    if (!source || manualMatch) return true;
    const th = currentLang === 'th';
    const choice = await teamLibrary.ask(
        th ? `คู่นี้เชื่อมกับ ${source}` : `This match is linked to ${source}`,
        th ? `เปลี่ยนทีมแล้ว คะแนนจะไม่ถูกส่งไปที่ ${source} จนกว่าจะโหลดคู่จากตารางอีกครั้ง ถ้าคู่เดิมยังไม่ได้บันทึกคะแนน ให้ยกเลิกแล้วบันทึกก่อน`
            : `After changing the team, scores are not sent to ${source} until you load a match again. If this match's score is not saved yet, cancel and save it first.`,
        [{ value: 'manual', label: th ? 'เปลี่ยนทีม และหยุดส่งคะแนน' : 'Change team and stop sending' },
         { value: 'linked', label: th ? 'ยังเป็นคู่เดิม ส่งคะแนนต่อ' : 'Same match, keep sending' }]);
    if (!choice) return false;
    if (choice === 'manual') {
        clearTimeout(dockSyncTimer);
        setManualMatch(true);
    }
    return true;
};
const showTeam = (team, t) => {
    const m = teamOf(team);
    if (t.pattern) setKitPattern(team, t.name, t.pattern);
    saveTeamColors(t.name, t.color1, t.color2, currentColorDivision, t.color3 || '');
    m.color3 = t.color3 || ''; // updateTeamUI reloads it from the saved colours only when the name changes
    m.name = t.name;
    updateTeamUI(team, t.name, t.logoFile, t.color1, t.color2);
};
async function pickLibraryTeam(team, record) {
    if (!await confirmTeamChange()) return;
    showTeam(team, record);
    saveToLibrary(team);
}
const applyTypedName = async (team, name) => {
    await teamLibrary.ready;
    const m = teamOf(team);
    const before = teamLibrary.get(m.name);
    const known = teamLibrary.get(name);
    if (known && known !== before) return pickLibraryTeam(team, { ...known, name });
    let isNew = !!before && isDefaultTeamName(name);
    // The card shows a saved team: is this a spelling fix, or the next team?
    if (before && !known && !isNew) {
        const th = currentLang === 'th';
        const choice = await teamLibrary.ask(
            `${before.name.replace(/\//g, ' ')} → ${name.replace(/\//g, ' ')}`,
            th ? 'ชื่อนี้เป็นทีมใหม่ หรือแก้ชื่อทีมเดิม?' : 'Is this a new team, or a new name for the same team?',
            [{ value: 'new', label: th ? 'ทีมใหม่ (เริ่มโลโก้และสีใหม่)' : 'New team (new logo and colours)' },
             { value: 'rename', label: th ? 'แก้ชื่อทีมเดิม (โลโก้และสีเดิม)' : 'Same team (keep logo and colours)' }]);
        if (!choice) return;
        isNew = choice === 'new';
    }
    if (isNew) {
        if (!await confirmTeamChange()) return;
        const colors = loadTeamColors(name) || { color1: '#ffffff', color2: '#000000' };
        showTeam(team, { name, logoFile: '', ...colors });
    } else {
        const now = teamOf(team);
        const look = teamLook(now);
        if (before) teamLibrary.remove(before.key);
        showTeam(team, { name, logoFile: now.logoFile, ...look });
    }
    saveToLibrary(team);
};
const chooseTeamLogo = (team) => teamLibrary.chooseLogo((token) => {
    const m = teamOf(team);
    updateTeamUI(team, m.name, token, m.color1, m.color2);
    saveToLibrary(team);
});
const setupTeamCards = () => {
    ['A', 'B'].forEach(team => {
        const card = document.getElementById(`mbCard${team}`);
        const logo = card?.querySelector('.mb-logo');
        if (!logo) return;
        logo.title = teamLibrary.text().logoTip;
        logo.tabIndex = 0;
        logo.setAttribute('role', 'button');
        logo.addEventListener('click', () => chooseTeamLogo(team));
        logo.addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); chooseTeamLogo(team); }
        });
        elements[`name${team}`].addEventListener('click', () => enterEditMode(team));
        const btn = card.querySelector('.mb-teams');
        btn.title = teamLibrary.text().teamsTip;
        btn.setAttribute('aria-label', btn.title);
        btn.addEventListener('click', () => teamLibrary.open(team));
    });
};

const enterEditMode = (team) => {
    const isA = team === 'A';
    const masterTeam = isA ? masterTeamA : masterTeamB;
    const nameDiv = isA ? elements.nameA : elements.nameB;
    const nameInput = isA ? elements.nameAInput : elements.nameBInput;
    const editBtn = isA ? elements.editBtnA : elements.editBtnB;
    const okBtn = isA ? elements.okBtnA : elements.okBtnB;
    nameDiv.style.display = 'none';
    editBtn.style.display = 'none';
    nameInput.value = masterTeam.name.replace(/\//g, '/');
    nameInput.style.display = 'block';
    okBtn.style.display = 'inline-flex';
    nameInput.focus();
    nameInput.select();
    // V2.9.2: Enter/Escape key support
    nameInput.onkeydown = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); exitEditMode(team, true); }
        else if (e.key === 'Escape') { e.preventDefault(); exitEditMode(team, false); }
    };
};

const exitEditMode = (team, applyChanges) => {
    const isA = team === 'A';
    const masterTeam = isA ? masterTeamA : masterTeamB;
    const nameDiv = isA ? elements.nameA : elements.nameB;
    const nameInput = isA ? elements.nameAInput : elements.nameBInput;
    const editBtn = isA ? elements.editBtnA : elements.editBtnB;
    const okBtn = isA ? elements.okBtnA : elements.okBtnB;
    if (applyChanges) {
        const newName = nameInput.value.trim() || masterTeam.name;
        // Only broadcast if changed
        if (newName !== masterTeam.name) applyTypedName(team, newName);
    }
    nameDiv.style.display = 'block';
    editBtn.style.display = 'inline-flex';
    nameInput.style.display = 'none';
    okBtn.style.display = 'none';
};

const setupEventListeners = () => {
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.getAttribute('id')?.startsWith('keybind-input') || e.target.getAttribute('id')?.startsWith('action-source-input')) return;

        const keybinds = getStoredKeybinds();
        const modifiers = [];
        if (e.ctrlKey) modifiers.push('CONTROL');
        if (e.altKey) modifiers.push('ALT');
        if (e.shiftKey) modifiers.push('SHIFT');

        let key = e.key;
        if (key === ' ') {
            key = 'SPACE';
        } else if (key === 'Control' || key === 'Alt' || key === 'Shift' || key === 'Meta') {
            key = '';
        } else {
            // Normalize using layout-independent code if it is a standard Key or Digit
            if (e.code && e.code.startsWith('Key')) {
                key = e.code.slice(3).toUpperCase();
            } else if (e.code && e.code.startsWith('Digit')) {
                key = e.code.slice(5);
            } else {
                key = key.toUpperCase();
            }
        }

        if (!key && modifiers.length === 0) return;

        const keyCombination = [...modifiers, key].filter(k => k).join('+');

        let action = null;
        for (const [id, storedCombination] of Object.entries(keybinds)) {
            if (storedCombination === keyCombination) {
                action = id;
                break;
            }
        }

        if (action) {
            e.preventDefault();
            switch (action) {
                case 'scoreA_plus': changeScore('A', 1); break;
                case 'scoreA_minus': changeScore('A', -1); break;
                case 'scoreB_plus': changeScore('B', 1); break;
                case 'scoreB_minus': changeScore('B', -1); break;
                case 'score2A_plus': changeScore2('A', 1); break;
                case 'score2A_minus': changeScore2('A', -1); break;
                case 'score2B_plus': changeScore2('B', 1); break;
                case 'score2B_minus': changeScore2('B', -1); break;
                case 'timer_playpause': if (interval) { stopTimer(); } else { startTimer(); }; break;
                case 'timer_resetstart': resetToStartTime(); break;
                case 'timer_togglehalf': toggleHalf(); break;
                case 'full_reset': showConfirmReset(); break;
                default: return;
            }
        }
    });

    const saveHandler = () => {
        localStorage.setItem('detailsText', elements.detailsText.value);
        const actionSettings = loadActionSettings().map((setting, i) => {
            const idx = i + 1;
            const nameInput = $(`action-name-${idx}`);
            const colorInput = $(`action-color-${idx}`);
            const heightInput = $(`action-height-${idx}`);
            const sourceInput = $(`action-source-input-${idx}`);
            const sceneInput = $(`action-scene-input-${idx}`);
            const actionSelect = $(`action-type-${idx}`);
            return {
                ...setting,
                name: nameInput.value,
                backgroundColor: colorInput.value,
                height: Math.max(25, Math.min(100, parseInt(heightInput.value) || 35)),
                targetSource: sourceInput.value.trim(),
                targetScene: sceneInput.value.trim(),
                actionType: actionSelect.value,
            };
        });
        localStorage.setItem(ACTION_SETTINGS_KEY, JSON.stringify(actionSettings));
        renderActionButtons();
        closeAllPopups();
        showToast(translations[currentLang].toastSaved, 'success');
    };
    elements.saveDetailsBtnTop.addEventListener('click', saveHandler);

    const closeHandler = () => {
        const keybindsList = translations[currentLang].keybindsList || [];
        keybindsList.forEach(item => toggleKeybindEditMode(item.id, false));
        loadActionSettings().forEach((_, i) => toggleActionEditMode(i + 1, false));
        closeAllPopups();
    };
    if (elements.closeDetailsBtnTop) elements.closeDetailsBtnTop.addEventListener('click', closeHandler);
    if (elements.closeDetailsBtnBottom) elements.closeDetailsBtnBottom.addEventListener('click', closeHandler);

    elements.languageSelector.addEventListener('change', (e) => setLanguage(e.target.value));
    elements.excelBtn.addEventListener('click', handleDataSourceAction);

    // NEW LISTENERS FOR DATA SOURCE
    document.querySelectorAll('input[name="dataSource"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            setDataSourceMode(e.target.value);
        });
    });

    const saveGSheetBtn = document.getElementById('saveGSheetBtn');
    if (saveGSheetBtn) {
        saveGSheetBtn.addEventListener('click', () => {
            const input = document.getElementById('gsheetUrlInput');
            if (input) {
                const url = input.value.trim();
                if (url) {
                    googleSheetUrl = url;
                    localStorage.setItem('googleSheetUrl', url);
                    showToast(translations[currentLang].toastSaved, 'success');
                }
            }
        });
    }

    const saveJamornzBtn = document.getElementById('saveJamornzBtn');
    if (saveJamornzBtn) {
        saveJamornzBtn.addEventListener('click', () => {
            const input = document.getElementById('jamornzUrlInput');
            if (input) {
                const url = input.value.trim();
                if (url) {
                    jamornzTournamentUrl = url;
                    localStorage.setItem('jamornzTournamentUrl', url);
                    fetchJamornzTournament();
                } else {
                    showToast('กรุณากรอก URL หรือ ID ของ Jamornz Tournament', 'error');
                }
            }
        });
    }

    const editJamornzPasswordBtn = document.getElementById('editJamornzPasswordBtn');
    if (editJamornzPasswordBtn) {
        editJamornzPasswordBtn.addEventListener('click', () => {
            const passwordInput = document.getElementById('jamornzPasswordInput');
            if (!passwordInput) return;
            passwordInput.disabled = false;
            passwordInput.focus();
            passwordInput.select();
            jamornzConnection = null;
            setJamornzConnectionStatus('<i class="fas fa-pen"></i> กรอกรหัส 4 หลัก แล้วกด “ยืนยันรหัสและเชื่อมต่อ”', 'info');
        });
    }

    const fetchLocalManagerBtn = document.getElementById('fetchLocalManagerBtn');
    if (fetchLocalManagerBtn) {
        fetchLocalManagerBtn.addEventListener('click', fetchTournamentManagerFeed);
    }

    const localManagerDateSelect = document.getElementById('localManagerDateSelect');
    if (localManagerDateSelect) {
        localManagerDateSelect.addEventListener('change', () => {
            if (dataSourceMode === 'tournamentManager') fetchTournamentManagerFeed();
        });
    }

    const localManagerFieldSelect = document.getElementById('localManagerFieldSelect');
    if (localManagerFieldSelect) {
        localManagerFieldSelect.addEventListener('change', () => {
            if (dataSourceMode === 'tournamentManager') fetchTournamentManagerFeed();
        });
    }

    const syncScoreBtn = document.getElementById('syncScoreBtn');
    if (syncScoreBtn) {
        syncScoreBtn.addEventListener('click', () => (jamornzConnection && dataSourceMode !== 'tournamentManager' ? finishJamornzMatch() : syncScoreToTournamentManager()));
    }


    elements.loadBtn.addEventListener('click', applyMatch);
    elements.fullResetBtn.addEventListener('click', showConfirmReset);
    // V2.9.2: Confirm dialog buttons
    if (elements.confirmYesBtn) elements.confirmYesBtn.addEventListener('click', () => { fullReset(); hideConfirmReset(); });
    if (elements.confirmNoBtn) elements.confirmNoBtn.addEventListener('click', hideConfirmReset);
    if (elements.confirmOverlay) elements.confirmOverlay.addEventListener('click', hideConfirmReset);
    elements.swapBtn.addEventListener('click', swapTeams);
    elements.scoreAPlusBtn.addEventListener('click', () => changeScore('A', 1));
    elements.scoreAMinusBtn.addEventListener('click', () => changeScore('A', -1));
    elements.scoreBPlusBtn.addEventListener('click', () => changeScore('B', 1));
    elements.scoreBMinusBtn.addEventListener('click', () => changeScore('B', -1));
    elements.resetScoreBtn.addEventListener('click', resetScore);

    // Basketball & Undo Buttons Listeners
    const bPlus1A = document.getElementById('scoreAPlus1Btn');
    const bPlus2A = document.getElementById('scoreAPlus2Btn');
    const bPlus3A = document.getElementById('scoreAPlus3Btn');
    const bPlus1B = document.getElementById('scoreBPlus1Btn');
    const bPlus2B = document.getElementById('scoreBPlus2Btn');
    const bPlus3B = document.getElementById('scoreBPlus3Btn');
    const undoBtn = document.getElementById('undoScoreBtn');

    if (bPlus1A) bPlus1A.addEventListener('click', () => changeScore('A', 1));
    if (bPlus2A) bPlus2A.addEventListener('click', () => changeScore('A', 2));
    if (bPlus3A) bPlus3A.addEventListener('click', () => changeScore('A', 3));
    if (bPlus1B) bPlus1B.addEventListener('click', () => changeScore('B', 1));
    if (bPlus2B) bPlus2B.addEventListener('click', () => changeScore('B', 2));
    if (bPlus3B) bPlus3B.addEventListener('click', () => changeScore('B', 3));
    if (undoBtn) undoBtn.addEventListener('click', () => window.undoLastScore());

    if (elements.swapScoreBtn) {
        // Shows whether the score panel is swapped (B | A) or normal (A | B), and remembers it.
        const swapState = document.createElement('div');
        swapState.id = 'swapScoreState';
        swapState.style.cssText = 'font-size:10px;font-weight:700;line-height:1.15;text-align:center;margin-top:-4px;white-space:nowrap;';
        elements.swapScoreBtn.insertAdjacentElement('afterend', swapState);
        const applyScoreSwap = (swapped) => {
            const panel = document.getElementById('matchBoard') || document.querySelector('.score-panel-clean');
            if (panel) panel.style.flexDirection = swapped ? 'row-reverse' : 'row';
            // V2.9.6.1: score 2 stays on the same side as its team's main score
            const panel2 = document.querySelector('#score2Card .score-panel-clean');
            if (panel2 && panel2 !== panel) panel2.style.flexDirection = swapped ? 'row-reverse' : 'row';
            swapState.innerHTML = swapped
                ? '<span style="color:#fbbf24;">สลับแล้ว</span><br><span style="color:#fde68a;">B | A</span>'
                : '<span style="color:#94a3b8;">ปกติ</span><br><span style="color:#cbd5e1;">A | B</span>';
            elements.swapScoreBtn.style.boxShadow = swapped ? '0 0 0 3px rgba(251,191,36,.55), 0 0 12px rgba(251,191,36,.6)' : 'none';
            elements.swapScoreBtn.style.opacity = swapped ? '1' : '0.75';
            elements.swapScoreBtn.title = swapped ? 'สลับฝั่งคะแนนอยู่ (B | A) — กดเพื่อกลับเป็นปกติ' : 'ฝั่งคะแนนปกติ (A | B) — กดเพื่อสลับ';
            try { localStorage.setItem('scorePanelSwapped', swapped ? '1' : '0'); } catch (e) {}
        };
        let scoreSwapped = false;
        try { scoreSwapped = localStorage.getItem('scorePanelSwapped') === '1'; } catch (e) {}
        applyScoreSwap(scoreSwapped);
        elements.swapScoreBtn.addEventListener('click', () => {
            scoreSwapped = !scoreSwapped;
            applyScoreSwap(scoreSwapped);
            showToast(scoreSwapped ? 'สลับฝั่งคะแนนแล้ว (B | A)' : 'ฝั่งคะแนนกลับเป็นปกติ (A | B)', 'info');
        });
    }

    elements.score2APlusBtn.addEventListener('click', () => changeScore2('A', 1));
    elements.score2AMinusBtn.addEventListener('click', () => changeScore2('A', -1));
    elements.score2BPlusBtn.addEventListener('click', () => changeScore2('B', 1));
    elements.score2BMinusBtn.addEventListener('click', () => changeScore2('B', -1));
    elements.resetScore2Btn.addEventListener('click', resetScore2);

    elements.score2VisibilityCheck.addEventListener('change', (e) => saveVisibilitySetting('score2', e.target.checked));
    elements.swapCardVisibilityCheck.addEventListener('change', (e) => saveVisibilitySetting('swapCard', e.target.checked));
    elements.actionCardVisibilityCheck.addEventListener('change', (e) => saveVisibilitySetting('actionButtons', e.target.checked));
    if (elements.touchModeCheck) elements.touchModeCheck.addEventListener('change', (e) => saveVisibilitySetting('touchMode', e.target.checked));

    // V2.8.1 Listeners
    if (elements.visibility_plus_minus) elements.visibility_plus_minus.addEventListener('change', (e) => saveVisibilitySetting('showPlusMinus', e.target.checked));
    if (elements.visibility_reset_time) elements.visibility_reset_time.addEventListener('change', (e) => saveVisibilitySetting('showResetTime', e.target.checked));
    if (elements.visibility_reset_start) elements.visibility_reset_start.addEventListener('change', (e) => saveVisibilitySetting('showResetStart', e.target.checked));
    if (elements.visibility_edit_time) elements.visibility_edit_time.addEventListener('change', (e) => saveVisibilitySetting('showEditTime', e.target.checked));
    if (elements.visibility_countdown) elements.visibility_countdown.addEventListener('change', (e) => saveVisibilitySetting('showCountdown', e.target.checked));
    if (elements.visibility_undo_half) elements.visibility_undo_half.addEventListener('change', (e) => saveVisibilitySetting('showUndoHalf', e.target.checked));

    if (elements.labelCountInput) {
        elements.labelCountInput.addEventListener('change', (e) => {
            let val = parseInt(e.target.value);
            if (val < 0) val = 0;
            if (val > 5) val = 5; // Enforce max
            saveVisibilitySetting('labelCount', val);
        });
    }

    elements.resetKeybindsBtn.addEventListener('click', resetKeybinds);
    elements.resetColorsBtn.addEventListener('click', resetTeamColors);

    elements.halfBtn.addEventListener('click', toggleHalf);
    if (elements.undoHalfBtn) elements.undoHalfBtn.addEventListener('click', undoHalf);
    elements.playBtn.addEventListener('click', startTimer);
    elements.pauseBtn.addEventListener('click', stopTimer);
    elements.resetToStartBtn.addEventListener('click', resetToStartTime);
    elements.resetToZeroBtn.addEventListener('click', resetToZero);
    elements.editTimeBtn.addEventListener('click', openTimeSettings);
    elements.countdownCheck.addEventListener('change', () => { isCountdown = elements.countdownCheck.checked; });
    // V2.9.2: Settings Tab click handlers
    document.querySelectorAll('.settings-tab-btn').forEach(btn => {
        btn.type = 'button';
        btn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            switchSettingsTab(btn.getAttribute('data-tab'));
        });
    });

    // Settings Tab Arrow Navigation
    const arrowLeft = document.getElementById('settingsTabArrowLeft');
    const arrowRight = document.getElementById('settingsTabArrowRight');
    const settingsTabs = document.getElementById('settingsTabs');

    if (arrowLeft && arrowRight && settingsTabs) {
        arrowLeft.addEventListener('click', () => {
            const btns = Array.from(settingsTabs.querySelectorAll('.settings-tab-btn'));
            const activeIdx = btns.findIndex(btn => btn.classList.contains('active'));
            if (activeIdx > 0) {
                btns[activeIdx - 1].click();
            } else if (btns.length > 0) {
                btns[btns.length - 1].click();
            }
        });
        arrowRight.addEventListener('click', () => {
            const btns = Array.from(settingsTabs.querySelectorAll('.settings-tab-btn'));
            const activeIdx = btns.findIndex(btn => btn.classList.contains('active'));
            if (activeIdx >= 0 && activeIdx < btns.length - 1) {
                btns[activeIdx + 1].click();
            } else if (btns.length > 0) {
                btns[0].click();
            }
        });
    }
    // V2.9.2: Color Count listener
    if (elements.colorCountSelect) {
        elements.colorCountSelect.addEventListener('change', (e) => {
            localStorage.setItem('colorCount', e.target.value);
            applyColorCount();
        });
    }
    elements.settingsBtn.addEventListener('click', () => {
        elements.detailsText.value = localStorage.getItem('detailsText') || '';
        const lineTemplateInput = document.getElementById('youtubeLineTemplate');
        if (lineTemplateInput) lineTemplateInput.value = localStorage.getItem('youtubeLineTemplate') || '<youtube_time> <label2> <TeamA> VS <TeamB>';
        const youtubeFooter = document.getElementById('youtubeFooterText');
        if (youtubeFooter) {
            const savedFooter = localStorage.getItem('youtubeFooterText');
            if (savedFooter !== null) {
                youtubeFooter.value = savedFooter;
            } else {
                const legacy = localStorage.getItem('youtubeDetailsText');
                if (legacy && !legacy.includes('<youtube_time>')) {
                    youtubeFooter.value = legacy;
                } else {
                    youtubeFooter.value = 
`-------------------------------------
รายการ...
📅 แข่งขันวัน...
⚽ สนาม...
-------------------------------------
🏆 #...
🎥 #JamornzMedia #จามรมีเดี่ย`;
                }
            }
        }
        renderYoutubeTimestamps();
        updateYoutubeTimerDisplay();
        if (elements.maxHalvesSelect) elements.maxHalvesSelect.value = maxHalves; // NEW: Set value
        
        // Load half format settings
        if (elements.halfStyleSelect) {
            const savedStyle = localStorage.getItem('halfStyle') || 'ordinal';
            elements.halfStyleSelect.value = savedStyle;
            if (elements.customHalfFormatContainer) {
                elements.customHalfFormatContainer.style.display = savedStyle === 'custom' ? 'flex' : 'none';
            }
        }
        if (elements.customHalfFormatInput) {
            elements.customHalfFormatInput.value = localStorage.getItem('customHalfFormat') || '';
        }

        populateActionSettingsTable(currentLang);
        populateKeybindsTable(currentLang);
        applyVisibilitySettings();
        applyColorCount();
        loadIndicatorSettings();
        loadLabelAllSettings();
        updateObsLabelAll();
        const savedSettingsTab = localStorage.getItem('activeSettingsTab') || 'settingsTabGeneral';
        switchSettingsTab(document.getElementById(savedSettingsTab) ? savedSettingsTab : 'settingsTabGeneral');
        openPopup(elements.detailsPopup);
    });
    elements.copyBtn.addEventListener('click', copyDetails);
    const addActionBtn = document.getElementById('addActionButtonBtn');
    if (addActionBtn) addActionBtn.addEventListener('click', addActionButton);
    const youtubeConfirmBtn = document.getElementById('youtubeConfirmBtn');
    if (youtubeConfirmBtn) youtubeConfirmBtn.addEventListener('click', confirmYoutubeTimestamp);
    const youtubeEnabledToggle = document.getElementById('youtubeAnnouncementEnabled');
    if (youtubeEnabledToggle) youtubeEnabledToggle.addEventListener('change', event => {
        const enabled = event.target.checked;
        localStorage.setItem('youtubeAnnouncementEnabled', enabled ? 'true' : 'false');
        applyYoutubeAnnouncementEnabled(enabled);
    });
    const youtubeStartBtn = document.getElementById('youtubeTimerStartBtn');
    const youtubePauseBtn = document.getElementById('youtubeTimerPauseBtn');
    const youtubeResetBtn = document.getElementById('youtubeTimerResetBtn');
    if (youtubeStartBtn) youtubeStartBtn.addEventListener('click', startYoutubeTimer);
    if (youtubePauseBtn) youtubePauseBtn.addEventListener('click', pauseYoutubeTimer);
    if (youtubeResetBtn) youtubeResetBtn.addEventListener('click', resetYoutubeTimer);
    const saveYoutubeBtn = document.getElementById('saveYoutubeDetailsBtn');
    if (saveYoutubeBtn) saveYoutubeBtn.addEventListener('click', () => {
        const lineTemplate = document.getElementById('youtubeLineTemplate')?.value.trim() || '<youtube_time> <label2> <TeamA> VS <TeamB>';
        const footer = document.getElementById('youtubeFooterText')?.value || '';
        localStorage.setItem('youtubeLineTemplate', lineTemplate);
        localStorage.setItem('youtubeFooterText', footer);
        showToast('บันทึกการตั้งค่า YouTube เรียบร้อยแล้ว', 'success');
    });

    const copyYoutubeBtn = document.getElementById('copyYoutubeDetailsBtn');
    if (copyYoutubeBtn) copyYoutubeBtn.addEventListener('click', () => {
        const timestamps = document.getElementById('youtubeTimestampList')?.value.trim() || '';
        const footer = document.getElementById('youtubeFooterText')?.value.trim() || '';
        const fullText = [timestamps, footer].filter(Boolean).join('\n\n');

        if (!fullText) {
            showToast('ไม่มีข้อมูลสำหรับคัดลอก', 'warning');
            return;
        }

        navigator.clipboard.writeText(fullText).then(() => {
            showToast('คัดลอกรายละเอียด YouTube ครบชุดเรียบร้อยแล้ว', 'success');
        }).catch(() => {
            const textarea = document.createElement('textarea');
            textarea.value = fullText;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast('คัดลอกรายละเอียด YouTube ครบชุดเรียบร้อยแล้ว', 'success');
        });
    });

    const undoYoutubeBtn = document.getElementById('undoYoutubeTimestampBtn');
    if (undoYoutubeBtn) undoYoutubeBtn.addEventListener('click', undoYoutubeTimestamp);

    const clearYoutubeBtn = document.getElementById('clearYoutubeTimestampsBtn');
    if (clearYoutubeBtn) clearYoutubeBtn.addEventListener('click', () => {
        if (confirm('ล้างรายการ Timestamp ของ YouTube ทั้งหมดหรือไม่?')) {
            localStorage.setItem('youtubeTimestamps', '[]');
            renderYoutubeTimestamps();
            updateYoutubeButtonLabel();
            showToast('ล้างรายการ Timestamp ทั้งหมดแล้ว', 'info');
        }
    });
    const mainAnnounceBtn = document.getElementById('announceMainTabBtn');
    const youtubeAnnounceBtn = document.getElementById('announceYoutubeTabBtn');
    const switchAnnouncePanel = youtube => {
        document.getElementById('announceMainPanel').style.display = youtube ? 'none' : 'block';
        document.getElementById('announceYoutubePanel').style.display = youtube ? 'block' : 'none';
        mainAnnounceBtn.className = youtube ? 'btn-secondary' : 'btn-primary';
        youtubeAnnounceBtn.className = youtube ? 'btn-primary' : 'btn-secondary';
    };
    if (mainAnnounceBtn) mainAnnounceBtn.addEventListener('click', () => switchAnnouncePanel(false));
    if (youtubeAnnounceBtn) youtubeAnnounceBtn.addEventListener('click', () => switchAnnouncePanel(true));

    // LabelAll Event Listeners
    const saveLabelAllBtn = document.getElementById('saveLabelAllBtn');
    if (saveLabelAllBtn) saveLabelAllBtn.addEventListener('click', saveLabelAllSettings);

    const resetLabelAllBtn = document.getElementById('resetLabelAllPatternBtn');
    if (resetLabelAllBtn) resetLabelAllBtn.addEventListener('click', () => {
        applyLabelAllPreset(DEFAULT_LABEL_ALL_TEMPLATE);
        showToast('รีเซ็ตแพทเทิร์น LabelAll เรียบร้อยแล้ว', 'info');
    });

    const copyLabelAllBtn = document.getElementById('copyLabelAllBtn');
    if (copyLabelAllBtn) copyLabelAllBtn.addEventListener('click', copyLabelAllText);

    const createObsLabelAllBtn = document.getElementById('createObsLabelAllBtn');
    if (createObsLabelAllBtn) createObsLabelAllBtn.addEventListener('click', () => {
        createObsSource('LabelAll', 'Text (GDI+)', createObsLabelAllBtn);
    });

    const openLabelAllBtn = document.getElementById('openLabelAllBtn');
    if (openLabelAllBtn) openLabelAllBtn.addEventListener('click', () => {
        loadLabelAllSettings();
        openPopup(elements.detailsPopup);
        switchSettingsTab('settingsTabLabelAll');
    });

    // V2.9.6.1: Gear on the timer card opens Settings straight on the Timer tab
    const timerSettingsBtn = document.getElementById('timerSettingsBtn');
    if (timerSettingsBtn) timerSettingsBtn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        elements.settingsBtn.click();
        switchSettingsTab('settingsTabTimer');
    });

    const cleanCheck = document.getElementById('labelAllAutoCleanCheck');
    if (cleanCheck) {
        cleanCheck.addEventListener('change', () => {
            localStorage.setItem('labelAllAutoClean', cleanCheck.checked ? 'true' : 'false');
            updateObsLabelAll();
        });
    }

    const labelAllPatternInput = document.getElementById('labelAllPatternInput');
    if (labelAllPatternInput) {
        labelAllPatternInput.addEventListener('input', () => {
            localStorage.setItem('labelAllTemplate', labelAllPatternInput.value);
            updateLabelAllPreview();
        });
    }


    elements.helpBtn.addEventListener('click', () => openPopup(elements.helpPopup));
    elements.donateBtn.addEventListener('click', () => openPopup(elements.donatePopup));
    // V2.9.3: Changelog removed
    const changelogBtn = document.getElementById('changelogBtn');
    if (changelogBtn) changelogBtn.addEventListener('click', () => {
        const changelogPopup = document.getElementById('changelogPopup');
        if (changelogPopup) openPopup(changelogPopup);
    });
    elements.popupOverlay.addEventListener('click', closeAllPopups);

    elements.closeHelpBtn.addEventListener('click', closeAllPopups);
    elements.closeDonateBtn.addEventListener('click', closeAllPopups);
    if (elements.closeChangelogBtn) elements.closeChangelogBtn.addEventListener('click', closeAllPopups);
    elements.closeTimeSettingsBtn.addEventListener('click', closeAllPopups);
    elements.closeLogoPathBtn.addEventListener('click', closeAllPopups);
    if (elements.closeWelcomeSponsorBtn) {
        elements.closeWelcomeSponsorBtn.addEventListener('click', closeWelcomePopup);
    }

    elements.copyShopeeLinkBtn.addEventListener('click', () => copyLink(elements.copyShopeeLinkBtn.getAttribute('data-link')));
    elements.copyEasyDonateLinkBtn.addEventListener('click', () => copyLink(elements.copyEasyDonateLinkBtn.getAttribute('data-link')));
    const copyFacebookLinkBtn = document.getElementById('copyFacebookLinkBtn');
    if (copyFacebookLinkBtn) {
        copyFacebookLinkBtn.addEventListener('click', () => copyLink(copyFacebookLinkBtn.getAttribute('data-link')));
    }

    if (elements.copyExcelColumnsBtn) {
        elements.copyExcelColumnsBtn.addEventListener('click', () => {
            const copyText = document.getElementById("excelColumnList");
            copyText.select();
            copyText.setSelectionRange(0, 99999);
            navigator.clipboard.writeText(copyText.value).then(() => {
                window.showToast("Copied headers for Excel!", "success");
            });
        });
    }

    // Expose closeAllPopups to window for inline onclicks
    window.closeAllPopups = closeAllPopups;

    const closeMobileBtn = document.getElementById('closeMobilePopupBtn');
    if (closeMobileBtn) {
        closeMobileBtn.addEventListener('click', closeAllPopups);
    }

    elements.saveTimeSettingsBtn.addEventListener('click', saveTimeSettings);
    document.getElementById('addTimerRuleBtn')?.addEventListener('click', addTimerRule);
    elements.saveAndUpdateTimeBtn.addEventListener('click', saveAndUpdateTime);

    setupTeamCards();
    elements.editBtnA.addEventListener('click', () => enterEditMode('A'));
    elements.okBtnA.addEventListener('click', () => exitEditMode('A', true));
    elements.editBtnB.addEventListener('click', () => enterEditMode('B'));
    elements.okBtnB.addEventListener('click', () => exitEditMode('B', true));

    elements.colorA.addEventListener('input', debounce((e) => {
        updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, e.target.value, masterTeamA.color2);
    }, 300)); // Debounce 300ms
    elements.colorA2.addEventListener('input', debounce((e) => {
        updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, e.target.value);
    }, 300));
    elements.colorB.addEventListener('input', debounce((e) => {
        updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, e.target.value, masterTeamB.color2);
    }, 300));
    elements.colorB2.addEventListener('input', debounce((e) => {
        updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, e.target.value);
    }, 300));

    elements.injuryTimePlusBtn.addEventListener('click', () => changeInjuryTime(1));
    elements.injuryTimeMinusBtn.addEventListener('click', () => changeInjuryTime(-1));
    // V2.9.6.0: show the added time on air through PlayScore (graphic named "injury").
    const injuryShowBtn = document.getElementById('injuryShowBtn');
    if (injuryShowBtn) injuryShowBtn.addEventListener('click', async () => {
        if (injuryTime <= 0) return showToast('ยังไม่ได้ใส่ทดเวลา กด + ก่อน', 'warning');
        try {
            await runPlayScoreAction('Show', 'injury');
            showToast(`PlayScore: ทดเวลา +${injuryTime}`, 'success');
        } catch (err) {
            showToast(err.message || 'PlayScore ไม่ตอบสนอง', 'error');
        }
    });

    elements.logoPathBtn.addEventListener('click', () => {
        populateLogoCacheList();
        openPopup(elements.logoPathPopup);
    });
    elements.editLogoPathBtn.addEventListener('click', () => {
        const trans = translations[currentLang] || translations.en;
        const btnSpan = elements.editLogoPathBtn.querySelector('span');
        if (elements.logoPathInput.disabled) {
            elements.logoPathInput.disabled = false;
            elements.logoPathInput.focus();
            btnSpan.textContent = trans.save;
        } else {
            const newPath = cleanLogoFolderPath(elements.logoPathInput.value) || 'C:/OBSAssets/logos';
            logoFolderPath = newPath;
            localStorage.setItem('logoFolderPath', newPath);
            elements.currentLogoPath.textContent = newPath;
            elements.logoPathInput.value = newPath;
            elements.currentLogoPath.textContent = newPath;
            elements.logoPathInput.disabled = true;
            btnSpan.textContent = trans.edit;
            showToast(trans.toastSaved, 'success');
            // Send the logos from the new folder to OBS right away.
            lastQueuedImagePath.clear();
            lastAppliedImagePath.clear();
            updateTeamUI('A', masterTeamA.name, masterTeamA.logoFile, masterTeamA.color1, masterTeamA.color2);
            updateTeamUI('B', masterTeamB.name, masterTeamB.logoFile, masterTeamB.color1, masterTeamB.color2);
        }
    });

    elements.clearLogoCacheBtn.addEventListener('click', clearLogoCache);
    document.querySelectorAll('[data-action="create-web-logo-sources"]').forEach(btn => btn.addEventListener('click', () => createWebLogoSources()));

    // LOGO DROP ONE CLICK & DRAG
    elements.logoDropZone.addEventListener('dragover', handleDragOver);
    elements.logoDropZone.addEventListener('dragleave', handleDragLeave);
    elements.logoDropZone.addEventListener('drop', handleFileDrop);
    elements.logoDropZone.addEventListener('click', () => {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.multiple = true;
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        fileInput.onchange = (e) => {
            // Mock drag event structure for reuse of handleFileDrop logic or call simpler handler
            const files = Array.from(e.target.files);
            if (files.length > 0) processFiles(files);
        };
        document.body.appendChild(fileInput);
        fileInput.click();
        document.body.removeChild(fileInput);
    });

    // NEW: Max Halves Change Listener
    if (elements.maxHalvesSelect) {
        elements.maxHalvesSelect.addEventListener('change', (e) => {
            maxHalves = parseInt(e.target.value);
            localStorage.setItem('maxHalves', maxHalves);
            
            // Adjust current half if it's out of bounds of the new limit
            const activeHalves = getHalvesArray();
            let currentIndex = activeHalves.indexOf(half);
            if (currentIndex === -1 || currentIndex >= activeHalves.length) {
                half = activeHalves[activeHalves.length - 1] || '1st';
                const html = `<span class="half-ordinal">${half}</span>`;
                if (elements.halfText) elements.halfText.innerHTML = html;
                setText('half_text', half);
            }
        });
    }

    // Half Format Change Listeners
    if (elements.halfStyleSelect) {
        elements.halfStyleSelect.addEventListener('change', (e) => {
            const newStyle = e.target.value;
            setHalfStyle(newStyle);
            if (elements.customHalfFormatContainer) {
                elements.customHalfFormatContainer.style.display = newStyle === 'custom' ? 'flex' : 'none';
            }
        });
    }

    if (elements.customHalfFormatInput) {
        elements.customHalfFormatInput.addEventListener('input', debounce((e) => {
            localStorage.setItem('customHalfFormat', e.target.value);
            if (localStorage.getItem('halfStyle') === 'custom') {
                setHalfStyle('custom');
            }
        }, 500));
    }

    // Half Indicator Overlay Settings listeners
    const typeSelect = document.getElementById('indicatorTypeSelect');
    const directionSelect = document.getElementById('indicatorDirectionSelect');
    const widthInput = document.getElementById('indicatorWidthInput');
    const heightInput = document.getElementById('indicatorHeightInput');
    const gapInput = document.getElementById('indicatorGapInput');
    const radiusInput = document.getElementById('indicatorRadiusInput');
    const colorActiveInput = document.getElementById('indicatorActiveColorInput');
    const colorInactiveInput = document.getElementById('indicatorInactiveColorInput');
    const toggleBtn = document.getElementById('toggleIndicatorSettingsBtn');
    const createObsBtn = document.getElementById('createHalfIndicatorObsBtn');
    const copyLinkBtn = document.getElementById('copyHalfIndicatorLinkBtn');

    if (toggleBtn) toggleBtn.addEventListener('click', toggleIndicatorSettings);
    if (createObsBtn) createObsBtn.addEventListener('click', () => createHalfIndicatorObsSource(createObsBtn));
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
            const absPath = window.location.href.replace(/\/[^/]*$/, '') + '/half_indicator.html';
            navigator.clipboard.writeText(absPath).then(() => {
                showToast(translations[currentLang].toastCopied || "Copied to clipboard!", "success");
            }).catch(() => {
                // Fallback
                const input = document.createElement('input');
                input.value = absPath;
                document.body.appendChild(input);
                input.select();
                document.execCommand('copy');
                document.body.removeChild(input);
                showToast(translations[currentLang].toastCopied || "Copied to clipboard!", "success");
            });
        });
    }

    const saveVal = (key, val) => {
        localStorage.setItem(key, val);
        window.dispatchEvent(new StorageEvent('storage', { key }));
    };

    if (typeSelect) typeSelect.addEventListener('change', (e) => saveVal('indicator_type', e.target.value));
    if (directionSelect) directionSelect.addEventListener('change', (e) => saveVal('indicator_direction', e.target.value));
    if (widthInput) widthInput.addEventListener('input', (e) => saveVal('indicator_width', e.target.value));
    if (heightInput) heightInput.addEventListener('input', (e) => saveVal('indicator_height', e.target.value));
    if (gapInput) gapInput.addEventListener('input', (e) => saveVal('indicator_gap', e.target.value));
    if (radiusInput) radiusInput.addEventListener('input', (e) => saveVal('indicator_radius', e.target.value));
    if (colorActiveInput) colorActiveInput.addEventListener('input', (e) => saveVal('indicator_color_active', e.target.value));
    if (colorInactiveInput) colorInactiveInput.addEventListener('input', (e) => saveVal('indicator_color_inactive', e.target.value));
};

// NEW HELPER LOOP FOR FILES
const processFiles = async (files) => {
    let successCount = 0;
    showToast("Processing logos...", "info");
    const promises = files.map(file => {
        return new Promise((resolve) => {
            if (!file.type.startsWith('image/')) { resolve(); return; }
            const reader = new FileReader();
            reader.onload = (event) => {
                const fileName = file.name.replace(/\.(png|jpe?g|gif|webp)$/i, '');
                const logoKey = fileName.replace(/\s/g, '').toLowerCase();
                logoCache[logoKey] = event.target.result;
                successCount++;
                resolve();
            };
            reader.onerror = () => resolve();
            reader.readAsDataURL(file);
        });
    });
    await Promise.all(promises);
    if (successCount > 0) {
        saveLogoCache();
        showToast(`Added ${successCount} logos to cache.`, "success");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    applyYoutubeAnnouncementEnabled(localStorage.getItem('youtubeAnnouncementEnabled') === 'true');
    updateYoutubeButtonLabel();
    if (getYoutubeTimerState().running) {
        youtubeTimerInterval = setInterval(updateYoutubeTimerDisplay, 1000);
    }
    updateYoutubeTimerDisplay();
    const savedLang = localStorage.getItem('scoreboardLang') || 'th';
    const savedTime = localStorage.getItem('countdownStartTime');
    if (savedTime) {
        countdownStartTime = parseInt(savedTime, 10);
    }
    const savedPath = localStorage.getItem('logoFolderPath');
    if (savedPath) {
        logoFolderPath = cleanLogoFolderPath(savedPath) || logoFolderPath;
    }

    // LOAD DATA SOURCE SETTINGS
    const savedDSMode = localStorage.getItem('dataSourceMode');
    if (savedDSMode) {
        dataSourceMode = savedDSMode;
        // Update Radio
        const radio = document.querySelector(`input[name="dataSource"][value="${savedDSMode}"]`);
        if (radio) radio.checked = true;
    }

    const savedGSUrl = localStorage.getItem('googleSheetUrl');
    if (savedGSUrl) {
        googleSheetUrl = savedGSUrl;
        const input = document.getElementById('gsheetUrlInput');
        if (input) input.value = savedGSUrl;
    }

    const savedJamornzUrl = localStorage.getItem('jamornzTournamentUrl');
    if (savedJamornzUrl) {
        jamornzTournamentUrl = savedJamornzUrl;
        const input = document.getElementById('jamornzUrlInput');
        if (input) input.value = savedJamornzUrl;
    }

    const savedJamornzPassword = localStorage.getItem('jamornzPassword');
    if (savedJamornzPassword) {
        const passwordInput = document.getElementById('jamornzPasswordInput');
        if (passwordInput) passwordInput.value = savedJamornzPassword;
    }

    const savedJamornzRound = localStorage.getItem('jamornzRound');
    if (savedJamornzRound) {
        jamornzRound = savedJamornzRound;
    }

    let savedLocalManagerUrl = localStorage.getItem('localManagerUrl') || 'http://127.0.0.1:8765';
    if (savedLocalManagerUrl.includes(':8080')) {
        savedLocalManagerUrl = savedLocalManagerUrl.replace(':8080', ':8765');
        localStorage.setItem('localManagerUrl', savedLocalManagerUrl);
    }
    const localManagerInput = document.getElementById('localManagerUrlInput');
    if (localManagerInput) localManagerInput.value = savedLocalManagerUrl;

    const savedLocalManagerDate = localStorage.getItem('localManagerDate');
    const localManagerDateEl = document.getElementById('localManagerDateSelect');
    if (savedLocalManagerDate && localManagerDateEl) localManagerDateEl.value = savedLocalManagerDate;

    const savedLocalManagerField = localStorage.getItem('localManagerField');
    const localManagerFieldEl = document.getElementById('localManagerFieldSelect');
    if (savedLocalManagerField && localManagerFieldEl) localManagerFieldEl.value = savedLocalManagerField;

    setDataSourceMode(dataSourceMode);
    if (dataSourceMode === 'tournamentManager') {
        fetchTournamentManagerFeed();
    }

    loadLogoCache();
    masterTeamA = createDefaultTeam('A');
    masterTeamB = createDefaultTeam('B');

    elements.logoPathInput.value = logoFolderPath;
    elements.currentLogoPath.textContent = logoFolderPath;

    setupEventListeners();
    setLanguage(savedLang);

    applyVisibilitySettings();
    applyColorCount();
    renderActionButtons();
    resetToZero();
    resetHalfToDefault();
    loadIndicatorSettings();
    loadLabelAllSettings();
    updateObsLabelAll();

    window.copyTag = copyTag;

    // V2.9.2: Mobile Room Logic (Copy Link Handler Only — popup/create/close handled by outer DOMContentLoaded)
    const setupMobileRoomLogic = () => {
        const mobileLinkInput = document.getElementById('mobileLinkInput');

        // Copy Mobile Link
        const copyMobileLinkBtn = document.getElementById('copyMobileLinkBtn');
        if (copyMobileLinkBtn && mobileLinkInput) {
            copyMobileLinkBtn.addEventListener('click', () => {
                mobileLinkInput.select();
                document.execCommand('copy'); // Fallback
                if (navigator.clipboard) navigator.clipboard.writeText(mobileLinkInput.value);
                showToast("Link Copied", "success");
            });
        }
    };

    // --- V2.9.2: Loading State & Initialization ---
    const initApp = async () => {
        let startBtn = document.getElementById('closeWelcomeBtn');

        // 1. Try OBS Connect (Wait max 2 seconds to not block UI too long if offline)
        try {
            const obsPromise = obs.connect('ws://localhost:4455');
            const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject('timeout'), 2000));
            await Promise.race([obsPromise, timeoutPromise]);
            // Connected
        } catch (err) {
            if (err !== 'timeout') {
                showToast(translations[currentLang].toastObsError, 'error');
            } else {
                console.log('OBS Connection timed out (continuing offline)');
            }
        }

        // 2. Enable Start Button & Fix Logic
        if (startBtn) {
            // Remove old listeners (like closeWelcomePopup) to ensure "Start" behavior
            const newBtn = startBtn.cloneNode(true);
            startBtn.parentNode.replaceChild(newBtn, startBtn);
            startBtn = newBtn; // Update reference

            startBtn.disabled = false;
            startBtn.style.opacity = '1';
            startBtn.style.cursor = 'pointer';
            // DO NOT change innerHTML to "Close" - keep "Start Control Panel"

            // Attach Save & Enter Logic (single implementation: window.saveAndEnterApp)
            startBtn.addEventListener('click', async () => {
                await window.saveAndEnterApp();
            });
        }
    };

    // 4. Set Initial Half Display Style
    if (elements.halfText) {
        elements.halfText.innerHTML = `<span class="half-ordinal">${half}</span>`;
    }

    initApp();
    setupMobileRoomLogic();

    // V2.9.2: Copy Table to Clipboard (For Excel)
    window.copyTableToClipboard = (tableId) => {
        const table = document.getElementById(tableId);
        if (!table) return;

        let txt = "";

        // Headers
        const headers = Array.from(table.querySelectorAll("th")).map(th => th.innerText.trim());
        txt += headers.join("\t") + "\n";

        // Rows
        const rows = table.querySelectorAll("tbody tr");
        rows.forEach(row => {
            const cells = Array.from(row.querySelectorAll("td"));
            const rowData = cells.map(td => {
                // Check inputs/selects first
                const input = td.querySelector("input, select");
                if (input) {
                    if (input.type === 'checkbox') return input.checked ? 'TRUE' : 'FALSE';
                    return input.value;
                }
                return td.innerText.trim();
            });
            txt += rowData.join("\t") + "\n";
        });

        navigator.clipboard.writeText(txt).then(() => {
            window.showToast("Table copied to clipboard! Paste in Excel.", "success");
        }).catch(err => {
            console.error("Failed to copy: ", err);
            window.showToast("Failed to copy table.", "error");
        });
    };

    // Global function for HTML onclick
    window.openMobileControlPopup = () => {
        const popup = document.getElementById('mobileControlPopup');
        const overlay = document.getElementById('popupOverlay');
        if (popup) {
            popup.style.display = 'block';
            setTimeout(() => popup.classList.add('active'), 10);
        }
        if (overlay) {
            overlay.style.display = 'block';
            setTimeout(() => overlay.classList.add('active'), 10);
        }

        // Pre-fill Name & Load Settings
        const roomNameInput = document.getElementById('remoteRoomName');
        const mainSceneInput = document.getElementById('obsMainSceneName');
        const replaySceneInput = document.getElementById('obsReplaySceneName');

        if (roomNameInput && window.userIdentity && window.userIdentity.name) {
            roomNameInput.value = window.userIdentity.name;
        }
        if (mainSceneInput) mainSceneInput.value = localStorage.getItem('obsMainSceneName') || 'MainScene';
        if (replaySceneInput) replaySceneInput.value = localStorage.getItem('obsReplaySceneName') || 'SceneReplay';

        // Reset View based on state
        const createUI = document.getElementById('mobileCreateUI');
        const connUI = document.getElementById('remoteConnectionUI');
        if (createUI && connUI) {
            if (window.hostPeer && window.hostPeer.open) {
                createUI.style.display = 'none';
                connUI.style.display = 'block';
            } else {
                createUI.style.display = 'block';
                connUI.style.display = 'none';
            }
        }
    };

    const mobileBtn = document.getElementById('mobileControlBtn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', window.openMobileControlPopup);
    }

    // V2.9.2: Create Room / Save Settings
    const createRoomBtn = document.getElementById('createRoomBtn');
    if (createRoomBtn) {
        createRoomBtn.addEventListener('click', () => {
            // Save Scene Names
            const mainSceneInput = document.getElementById('obsMainSceneName');
            const replaySceneInput = document.getElementById('obsReplaySceneName');
            if (mainSceneInput) localStorage.setItem('obsMainSceneName', mainSceneInput.value.trim() || 'MainScene');
            if (replaySceneInput) localStorage.setItem('obsReplaySceneName', replaySceneInput.value.trim() || 'SceneReplay');

            // Switch UI
            const createUI = document.getElementById('mobileCreateUI');
            const connUI = document.getElementById('remoteConnectionUI');
            if (createUI) createUI.style.display = 'none';
            if (connUI) connUI.style.display = 'block';

            // Show Room ID container and close room button
            const roomIdContainer = document.getElementById('remoteRoomIdContainer');
            if (roomIdContainer) roomIdContainer.style.display = 'block';
            const closeRoomBtn2 = document.getElementById('closeRoomBtn');
            if (closeRoomBtn2) closeRoomBtn2.style.display = 'block';

            // Set Room Name display in QR section
            const roomNameInput = document.getElementById('remoteRoomName');
            const roomNameDisplay = document.getElementById('remoteRoomNameDisplay');
            if (roomNameDisplay && roomNameInput) {
                const roomName = roomNameInput.value.trim() || 'Room';
                roomNameDisplay.textContent = `🏠 ${roomName}`;
            }

            // Initialize Host
            if (window.setupMobileRoomLogic) window.setupMobileRoomLogic();
        });
    }

    // Close Room Button
    const closeRoomBtn = document.getElementById('closeRoomBtn');
    if (closeRoomBtn) {
        closeRoomBtn.addEventListener('click', () => {
            // Destroy Peer
            if (window.hostPeer) {
                window.hostPeer.destroy();
                window.hostPeer = null;
            }
            window.hostConn = [];

            // Clean up Firebase mobile_ entry
            if (window.userIdentity && window.userIdentity.name && window.firebase) {
                const key = `mobile_${sanitizeKey(window.userIdentity.name)}`;
                firebase.database().ref(`obs_rooms_score/${key}`).remove()
                    .catch(() => { });
            }

            // Reset UI
            const createUI = document.getElementById('mobileCreateUI');
            const connUI = document.getElementById('remoteConnectionUI');
            if (createUI) createUI.style.display = 'block';
            if (connUI) connUI.style.display = 'none';

            // Re-enable room name input
            const roomNameInput = document.getElementById('remoteRoomName');
            if (roomNameInput) roomNameInput.disabled = false;

            const statusEl = document.getElementById('remoteStatusText');
            if (statusEl) {
                statusEl.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> รอการเชื่อมต่อ...';
                statusEl.style.color = '#94a3b8';
            }

            showToast('Room Closed', 'info');
        });
    }

    const defaultButton = document.getElementById('defaultOpen');
    if (defaultButton) defaultButton.classList.add('active');
});

// --- EXPOSE API FOR REMOTE CONTROL (V2.8) ---
window.fcpAPI = {
    applyMatch: applyMatch,
    changeScore: changeScore,
    changeScore2: changeScore2,
    resetToStartTime: resetToStartTime,
    updateTeamFromInputs: (team, name, color1, color2) => {
        const master = team === 'A' ? masterTeamA : masterTeamB;
        const newName = name || master.name;
        const newColor = color1 || master.color1;
        const newColor2 = color2 || master.color2;
        const renamed = newName !== master.name;
        const carried = teamLibrary.get(master.name);
        updateTeamUI(team, newName, master.logoFile, newColor, newColor2);
        if (renamed) saveMobileTeam(team, carried);

        // Sync input fields
        if (team === 'A') {
            elements.nameAInput.value = newName;
            elements.colorA.value = newColor;
            elements.colorA2.value = newColor2;
        } else {
            elements.nameBInput.value = newName;
            elements.colorB.value = newColor;
            elements.colorB2.value = newColor2;
        }
    },
    toggleHalf: toggleHalf,
    stopTimer: stopTimer,
    obs_saveReplay: () => {
        obs.call('SaveReplayBuffer').then(() => showToast("Replay Saved", "success")).catch(err => showToast("Save Replay Failed: " + err.error, "error"));
    },
    obs_setCurrentScene: (sceneName) => {
        obs.call('SetCurrentProgramScene', { sceneName: sceneName }).then(() => showToast("Switched to " + sceneName, "success")).catch(err => showToast("Switch Scene Failed: " + err.error, "error"));
    }
};

// Import Remote Logic
import './remote.js?v=2.9.6.0d';

// --- Welcome Screen Logic ---
window.initWelcomeScreen = () => {
    const screen = $('welcomeScreen');
    const provinceSelect = $('visitorProvince');
    const provinceOtherInput = $('visitorProvinceOther');
    const nameInput = $('visitorName');

    // Populate Provinces
    if (provinceSelect) {
        thaiProvinces.forEach(p => {
            const opt = document.createElement('option');
            opt.value = p;
            opt.textContent = p;
            provinceSelect.appendChild(opt);
        });
        // Add "Other" option
        const otherOpt = document.createElement('option');
        otherOpt.value = "Other";
        otherOpt.textContent = "Other / อื่นๆ";
        provinceSelect.appendChild(otherOpt);

        // V2.9.3: Don't set default province — force user to choose
        provinceSelect.value = ""; // Keep placeholder selected

        // Listener for "Other"
        provinceSelect.addEventListener('change', (e) => {
            if (e.target.value === 'Other') {
                if (provinceOtherInput) {
                    provinceOtherInput.style.display = 'block';
                    provinceOtherInput.focus();
                }
            } else {
                if (provinceOtherInput) provinceOtherInput.style.display = 'none';
            }
        });
    }

    if (userIdentity && userIdentity.name && !userIdentity.isTemporary) {
        if (nameInput) {
            nameInput.value = userIdentity.name;
            nameInput.disabled = true;
            nameInput.style.opacity = '0.7';
        }

        const editBtn = $('editNameBtn');
        if (editBtn) {
            editBtn.style.display = 'block';
            editBtn.onclick = () => {
                nameInput.disabled = false;
                nameInput.style.opacity = '1';
                nameInput.focus();
            };
        }

        const deleteContainer = $('deleteIdContainer');
        if (deleteContainer) {
            deleteContainer.style.display = 'block';
            const deleteBtn = $('deleteIdBtn');
            if (deleteBtn) {
                deleteBtn.onclick = async () => {
                    const confirmDel = await window.customConfirm(
                        'คุณแน่ใจหรือไม่?\nการดำเนินการนี้จะลบ ID, ชื่อ และเวลาสะสมของคุณออกจากระบบอย่างถาวร',
                        'ยืนยันการลบข้อมูล ID',
                        'fa-exclamation-triangle'
                    );
                    if (confirmDel) {
                        try {
                            if (typeof firebase !== 'undefined' && firebase.database) {
                                await firebase.database().ref('obs_id/' + userIdentity.ID).remove();
                                if (userIdentity.name) await firebase.database().ref(`obs_names/${nameIndexKey(userIdentity.name)}`).remove().catch(() => {});
                            }
                        } catch(e) { console.error("Error deleting ID from DB:", e); }
                        
                        localStorage.removeItem('userIdentity');
                        localStorage.removeItem('machineIdentityName');
                        localStorage.removeItem('usageTracker');
                        localStorage.removeItem('nameChangeLog');
                        location.reload();
                    }
                };
            }
        }

        if (provinceSelect) {
            // Check if province is in list
            if (thaiProvinces.includes(userIdentity.province)) {
                provinceSelect.value = userIdentity.province;
            } else {
                // Customized province
                provinceSelect.value = "Other";
                if (provinceOtherInput) {
                    provinceOtherInput.style.display = 'block';
                    provinceOtherInput.value = userIdentity.province;
                }
            }
        }
    } else {
        // V2.9.3: Auto-fill locked name from anti-spam if exists
        const lockedName = localStorage.getItem('machineIdentityName');
        if (lockedName && nameInput) {
            nameInput.value = lockedName;
        }
    }
};

// ---------------------------------------------------------------------------------------------
// Account = name + 4-digit PIN (works on any machine; no machine memory needed).
// Firebase obs_id/<ID> keeps a salted SHA-256 of the PIN, never the PIN itself.
// Legacy accounts without a PIN get one the next time their name is used.
const PIN_HASH_VERSION = 'v1';

const sha256Hex = async (text) => {
    const bytes = new TextEncoder().encode(text);
    if (window.crypto && window.crypto.subtle) {
        const digest = await window.crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Fallback for environments without SubtleCrypto (compact SHA-256).
    const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const len = bytes.length, total = ((len + 9 + 63) >> 6) << 6;
    const m = new Uint8Array(total); m.set(bytes); m[len] = 0x80;
    const view = new DataView(m.buffer); view.setUint32(total - 4, len * 8); view.setUint32(total - 8, Math.floor(len / 0x20000000));
    const w = new Uint32Array(64), rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < total; o += 64) {
        for (let i = 0; i < 16; i++) w[i] = view.getUint32(o + i * 4);
        for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, h] = H;
        for (let i = 0; i < 64; i++) {
            const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0;
            const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
            h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
        }
        [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) >>> 0; });
    }
    return H.map(v => v.toString(16).padStart(8, '0')).join('');
};

const hashAccountPin = (name, pin) =>
    sha256Hex(`obsscore-pin-${PIN_HASH_VERSION}|${String(name).trim().toLowerCase()}|${pin}`);

// Name index: obs_names/<name key> -> { ID }. Lets a login read one small record instead of
// downloading every user. Older accounts are found by a full scan once and then indexed.
const nameIndexKey = (name) => String(name).trim().toLowerCase().replace(/[.#$\[\]\/]/g, '_').substring(0, 60);
const writeNameIndex = async (name, id) => {
    try {
        await firebase.database().ref(`obs_names/${nameIndexKey(name)}`).set({ ID: id, name: String(name).substring(0, 30) });
    } catch (e) { console.warn('Name index write skipped:', e?.message || e); }
};

// Finds the Firebase account that owns this name (case-insensitive), including this machine's own.
const findAccountByName = async (name) => {
    if (typeof firebase === 'undefined' || !firebase.database) throw new Error('Firebase unavailable');
    const wanted = String(name).trim().toLowerCase();
    const db = firebase.database();

    // 1. Fast path through the name index.
    try {
        const indexSnap = await db.ref(`obs_names/${nameIndexKey(name)}`).once('value');
        const entry = indexSnap.val();
        if (entry && entry.ID) {
            const userSnap = await db.ref(`obs_id/${entry.ID}`).once('value');
            const user = userSnap.val();
            if (user && user.name && String(user.name).trim().toLowerCase() === wanted) {
                return { id: String(entry.ID), data: user };
            }
        }
    } catch (e) {
        console.warn('Name index read skipped:', e?.message || e);
    }

    // 2. Fallback: scan all accounts (older accounts without an index entry), then index the result.
    const snapshot = await db.ref('obs_id').once('value');
    const all = snapshot.val() || {};
    for (const key of Object.keys(all)) {
        const user = all[key];
        if (user && user.name && String(user.name).trim().toLowerCase() === wanted) {
            writeNameIndex(user.name, key);
            return { id: key, data: user };
        }
    }
    return null;
};

// PIN dialog built on the shared generic modal. Returns the 4-digit PIN, or null when cancelled.
window.customPin = ({ title, message, confirm = false, validate = null }) => new Promise((resolve) => {
    const overlay = document.getElementById('genericModalOverlay');
    const modal = document.getElementById('genericModal');
    const inputStyle = 'width:100%;box-sizing:border-box;margin-top:8px;padding:10px 12px;font-size:22px;letter-spacing:10px;text-align:center;border-radius:8px;border:1px solid rgba(255,255,255,0.25);background:rgba(0,0,0,0.35);color:#fff;';
    document.getElementById('genericModalTitle').innerHTML = `<i class="fas fa-key"></i> ${title}`;
    document.getElementById('genericModalMsg').innerHTML = `
        <div>${message.replace(/\n/g, '<br>')}</div>
        <input id="pinInput1" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" style="${inputStyle}">
        ${confirm ? `<div style="margin-top:10px;font-size:13px;color:#cbd5e1;">ยืนยันรหัสอีกครั้ง</div><input id="pinInput2" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" style="${inputStyle}">` : ''}
        <div id="pinError" style="color:#f87171;margin-top:8px;min-height:18px;font-size:13px;"></div>`;
    document.getElementById('genericModalBtnContainer').innerHTML = `
        <button id="pinOkBtn" class="btn-success" style="flex: 1;"><i class="fas fa-check"></i> ตกลง</button>
        <button id="pinCancelBtn" class="btn-secondary" style="flex: 1;"><i class="fas fa-times"></i> ยกเลิก</button>`;
    overlay.style.display = 'block';
    modal.style.display = 'block';

    const first = document.getElementById('pinInput1');
    const second = document.getElementById('pinInput2');
    const error = document.getElementById('pinError');
    [first, second].forEach(input => {
        if (!input) return;
        input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, 4); error.textContent = ''; });
        input.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('pinOkBtn').click(); });
    });
    setTimeout(() => first.focus(), 50);

    const close = (value) => { overlay.style.display = 'none'; modal.style.display = 'none'; resolve(value); };
    document.getElementById('pinCancelBtn').onclick = () => close(null);
    document.getElementById('pinOkBtn').onclick = async () => {
        const pin = first.value;
        if (!/^\d{4}$/.test(pin)) { error.textContent = 'รหัสต้องเป็นตัวเลข 4 หลัก'; first.focus(); return; }
        if (confirm && second.value !== pin) { error.textContent = 'รหัสทั้งสองช่องไม่ตรงกัน'; second.focus(); return; }
        if (validate) {
            const problem = await validate(pin);
            if (problem) { error.textContent = problem; first.value = ''; first.focus(); return; }
        }
        close(pin);
    };
});

const PIN_LOCK_KEY = 'pinLock';
const pinLockRemainingSec = () => {
    try {
        const lock = JSON.parse(localStorage.getItem(PIN_LOCK_KEY) || '{}');
        return Math.max(0, Math.ceil(((lock.until || 0) - Date.now()) / 1000));
    } catch (e) { return 0; }
};

// Resolves which account (ID) this name belongs to.
// Returns { userID, data } on success, { cancelled: true } when the user cancels,
// or throws when Firebase cannot be reached (caller falls back to offline mode).
const resolveAccount = async (name, setStatus) => {
    let localId = null;
    try {
        const local = JSON.parse(localStorage.getItem('userIdentity') || '{}');
        if (local && local.ID && !local.isTemporary) localId = local.ID;
    } catch (e) {}

    const account = await findAccountByName(name);

    // New name: create the account with a PIN.
    if (!account) {
        const pin = await window.customPin({
            title: 'ตั้งรหัส 4 หลัก',
            message: `ตั้งรหัส 4 หลักให้ชื่อ "${name}"\nครั้งหน้าใช้ชื่อนี้กับรหัสนี้เข้าจากเครื่องไหนก็ได้ แม้จะล้างแคชไปแล้ว`,
            confirm: true
        });
        if (!pin) return { cancelled: true };
        const userID = localId || Math.floor(100000 + Math.random() * 900000).toString();
        await firebase.database().ref(`obs_id/${userID}`).update({
            name: name.substring(0, 30), ID: userID, pinHash: await hashAccountPin(name, pin),
            pinUpdated: new Date().toISOString()
        });
        await writeNameIndex(name, userID);
        return { userID, data: null };
    }

    // Existing account without a PIN (created before PINs existed): the owner sets one now.
    if (!account.data.pinHash) {
        const pin = await window.customPin({
            title: 'ตั้งรหัส 4 หลัก',
            message: `ชื่อ "${name}" ยังไม่มีรหัส\nตั้งรหัส 4 หลักเพื่อยืนยันว่าเป็นเจ้าของชื่อนี้ และใช้เข้าจากเครื่องไหนก็ได้`,
            confirm: true
        });
        if (!pin) return { cancelled: true };
        await firebase.database().ref(`obs_id/${account.id}`).update({
            pinHash: await hashAccountPin(name, pin), pinUpdated: new Date().toISOString()
        });
        setStatus('🔐 ตั้งรหัสเรียบร้อย', '#4ade80');
        return { userID: account.id, data: account.data };
    }

    // Same account already signed in on this machine.
    if (localId && account.id === localId) return { userID: account.id, data: account.data };

    // Account with a PIN: ask for it (5 wrong tries → wait 1 minute).
    const locked = pinLockRemainingSec();
    if (locked > 0) {
        setStatus(`⏳ ใส่รหัสผิดหลายครั้ง ลองใหม่ได้ใน ${locked} วินาที`, '#f59e0b');
        return { cancelled: true };
    }
    const pin = await window.customPin({
        title: 'ใส่รหัส 4 หลัก',
        message: `ใส่รหัส 4 หลักของชื่อ "${name}"\nลืมรหัส? ติดต่อผู้ดูแลผ่านปุ่ม "สนับสนุน"`,
        validate: async (candidate) => {
            if (pinLockRemainingSec() > 0) return `ใส่รหัสผิดหลายครั้ง ลองใหม่ได้ใน ${pinLockRemainingSec()} วินาที`;
            if (await hashAccountPin(name, candidate) === account.data.pinHash) {
                localStorage.removeItem(PIN_LOCK_KEY);
                return null;
            }
            let lock = {};
            try { lock = JSON.parse(localStorage.getItem(PIN_LOCK_KEY) || '{}'); } catch (e) {}
            const fails = (lock.fails || 0) + 1;
            if (fails >= 5) {
                localStorage.setItem(PIN_LOCK_KEY, JSON.stringify({ fails: 0, until: Date.now() + 60000 }));
                return 'ใส่รหัสผิด 5 ครั้ง กรุณารอ 1 นาที';
            }
            localStorage.setItem(PIN_LOCK_KEY, JSON.stringify({ fails, until: 0 }));
            return `รหัสไม่ถูกต้อง (เหลืออีก ${5 - fails} ครั้ง)`;
        }
    });
    if (!pin) return { cancelled: true };
    return { userID: account.id, data: account.data };
};

window.saveAndEnterApp = async () => {
    const nameInput = $('visitorName');
    const provinceSelect = $('visitorProvince');
    const provinceOtherInput = $('visitorProvinceOther');
    const startBtn = $('closeWelcomeBtn');
    const loadingStatus = document.getElementById('welcomeLoadingStatus');

    const setStatus = (msg, color = '#94a3b8') => {
        if (loadingStatus) loadingStatus.innerHTML = `<span style="color:${color}">${msg}</span>`;
    };

    const name = nameInput ? nameInput.value.trim() : '';

    // CASE 1: Empty fields → Temporary User
    if (!name || (provinceSelect && !provinceSelect.value)) {
        const confirmTemp = await window.customConfirm(
            'คุณยังไม่ได้กรอกข้อมูล\n\n' +
            'ต้องการเข้าแบบผู้ใช้ชั่วคราวหรือไม่?\n' +
            '(จะไม่มีการเก็บข้อมูลการใช้งาน)',
            'เข้าสู่ระบบแบบผู้เยี่ยมชม',
            'fa-user-secret'
        );
        if (!confirmTemp) return;

        userIdentity = {
            name: 'Guest_' + Math.floor(1000 + Math.random() * 9000),
            province: 'Unknown',
            platform: 'PC',
            ID: 'TEMP' + Math.floor(10000 + Math.random() * 90000),
            isTemporary: true
        };
        localStorage.setItem('userIdentity', JSON.stringify(userIdentity));
        window.userIdentity = userIdentity;
        setStatus('⚡ เข้าแบบผู้ใช้ชั่วคราว...', '#f59e0b');

        const screen = $('welcomeScreen');
        if (screen) {
            screen.style.opacity = '0';
            setTimeout(() => { screen.style.display = 'none'; }, 500);
        }
        return;
    }

    // CASE 2: Soft anti-spam — cooldown timer + warn
    const storedMachineId = localStorage.getItem('machineIdentityName');
    if (storedMachineId && !storedMachineId.startsWith('Guest_') && storedMachineId !== name) {
        const changeLog = JSON.parse(localStorage.getItem('nameChangeLog') || '{"count":0,"lastChanged":0}');
        const now = Date.now();
        const cooldownMs = 30 * 60 * 1000;
        const elapsed = now - (changeLog.lastChanged || 0);
        const remaining = cooldownMs - elapsed;

        if (remaining > 0) {
            const mins = Math.ceil(remaining / 60000);
            setStatus(`⏳ เปลี่ยนชื่อได้อีก ${mins} นาที (ชื่อปัจจุบัน: ${storedMachineId})`, '#f59e0b');
            if (nameInput) nameInput.value = storedMachineId;
            return;
        }

        const confirmChange = await window.customConfirm(
            `คุณกำลังเปลี่ยนชื่อจาก "${storedMachineId}" เป็น "${name}"\n\n` +
            `ยืนยันเปลี่ยนชื่อหรือไม่?\n(จะต้องรอ 30 นาทีก่อนเปลี่ยนครั้งถัดไป)`,
            'ยืนยันเปลี่ยนชื่อ',
            'fa-exclamation-triangle'
        );
        if (!confirmChange) {
            if (nameInput) nameInput.value = storedMachineId;
            return;
        }

        const newCount = (changeLog.count || 0) + 1;
        localStorage.setItem('nameChangeLog', JSON.stringify({
            count: newCount, lastChanged: now, previousName: storedMachineId
        }));

        if (newCount >= 3) {
            try {
                if (typeof firebase !== 'undefined' && firebase.database) {
                    await firebase.database().ref('obs_id_spam/' + Date.now()).set({
                        originalName: storedMachineId, attemptedName: name,
                        changeCount: newCount, timestamp: new Date().toISOString(),
                        userAgent: navigator.userAgent.substring(0, 100)
                    });
                }
            } catch (e) { console.error('Spam log error:', e); }
        }
        setStatus(`🔄 เปลี่ยนชื่อเป็น "${name}" สำเร็จ`, '#60a5fa');
    }

    let province = provinceSelect ? provinceSelect.value : 'Unknown';
    if (province === 'Other' && provinceOtherInput) {
        province = provinceOtherInput.value.trim();
        if (!province) {
            await window.customAlert('กรุณาระบุจังหวัด / Please specify your province', 'ข้อมูลไม่ครบ', 'fa-map-marker-alt');
            return;
        }
    }

    // Account = name + 4-digit PIN (see resolveAccount)
    let userID = null;
    try {
        if (startBtn) startBtn.disabled = true;
        setStatus('<i class="fas fa-spinner fa-spin"></i> กำลังโหลดข้อมูล...', '#60a5fa');

        const account = await resolveAccount(name, setStatus);
        if (account.cancelled) {
            if (!loadingStatus || !loadingStatus.textContent.includes('⏳')) setStatus('ยกเลิกแล้ว — กด Start อีกครั้งเมื่อพร้อม', '#94a3b8');
            if (startBtn) { startBtn.disabled = false; startBtn.textContent = 'Start'; }
            return;
        }
        userID = account.userID;
        const existingData = account.data;

        if (existingData && existingData.totalMinutes) {
            // V2.9.3: Always trust Firebase as the single source of truth for time
            const restoredMinutes = existingData.totalMinutes;
            localStorage.setItem('usageTracker', JSON.stringify({
                totalMinutes: restoredMinutes,
                lastUpdated: new Date().toISOString()
            }));
            const restoredRank = getRank(restoredMinutes);
            setStatus(`✅ พบข้อมูลเดิม: ${restoredRank.icon} ${restoredRank.nameTh} (${Math.floor(restoredMinutes/60)}h)`, '#4ade80');
        } else {
            setStatus('✅ ผู้ใช้ใหม่ — ยินดีต้อนรับ!', '#4ade80');
        }

        if (startBtn) { startBtn.disabled = false; startBtn.textContent = 'Start'; }
    } catch (err) {
        console.error('Firebase user check error:', err);
        setStatus('⚠️ ไม่สามารถเชื่อมต่อ Firebase ได้ — เข้าแบบออฟไลน์', '#f59e0b');
        if (startBtn) { startBtn.disabled = false; startBtn.textContent = 'Start'; }
    }
    if (!userID) {
        try {
            const existingIdentity = JSON.parse(localStorage.getItem('userIdentity') || '{}');
            if (existingIdentity && existingIdentity.ID && !existingIdentity.isTemporary) userID = existingIdentity.ID;
        } catch (e) {}
        if (!userID) userID = Math.floor(100000 + Math.random() * 900000).toString();
    }

    userIdentity = { name: name, province: province, platform: 'PC', ID: userID };
    localStorage.setItem('userIdentity', JSON.stringify(userIdentity));
    localStorage.setItem('machineIdentityName', name);
    window.userIdentity = userIdentity;
    updateUserIdentityUI();

    startUsageTracking(userIdentity);
    
    // V2.9.4: Increment visitor counter on every start
    if (window.incrementVisitorCounter) window.incrementVisitorCounter();

    const screen = $('welcomeScreen');
    if (screen) {
        screen.style.opacity = '0';
        setTimeout(() => { screen.style.display = 'none'; }, 500);
    }

    if (window.initOnlinePresenceSystem) window.initOnlinePresenceSystem();
};

const updateUserIdentityUI = () => {
    if (!userIdentity) return;
    const nameDisplay = $('visitorNameDisplay');
    const locationDisplay = $('visitorLocationDisplay');
    if (nameDisplay) nameDisplay.textContent = userIdentity.name;
    if (locationDisplay) locationDisplay.textContent = `${userIdentity.province}`;
};

// --- Quick Tag Logic ---
window.insertTag = (tagCode) => {
    const textarea = $('detailsText');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const after = text.substring(end, text.length);

    textarea.value = before + tagCode + after;
    textarea.selectionStart = textarea.selectionEnd = start + tagCode.length;
    textarea.focus();

    // Trigger save
    localStorage.setItem('detailsText', textarea.value);
};

// Update copyDetails to include new tags
const originalCopyDetails = copyDetails; // Backup if needed, but we will overwrite
window.copyDetails = () => {
    const template = localStorage.getItem('detailsText') || '';
    if (!template.trim()) return showToast(translations[currentLang].toastNoTextToCopy, 'error');

    let teamAName = masterTeamA.name.replace(/\//g, ' ');
    let teamBName = masterTeamB.name.replace(/\//g, ' ');

    const filled = template
        .replace(/<TeamA>/gi, teamAName)
        .replace(/<TeamB>/gi, teamBName)
        .replace(/<label1>/gi, elements.label1.textContent)
        .replace(/<label2>/gi, elements.label2.textContent)
        .replace(/<label3>/gi, elements.label3.textContent)
        .replace(/<label4>/gi, elements.label4.textContent)
        .replace(/<label5>/gi, elements.label5.textContent)
        .replace(/<score_team_a>/gi, masterTeamA.score)
        .replace(/<score_team_b>/gi, masterTeamB.score)
        .replace(/<score2_team_a>/gi, masterTeamA.score2)
        .replace(/<score2_team_b>/gi, masterTeamB.score2)
        .replace(/<time_counter>/gi, elements.timerText.textContent)
        // Remove half_text logic or keep it but it's not in the list
        .replace(/<half_text>/gi, elements.halfText.textContent)
        .replace(/<LabelAll>/gi, formatLabelAllText());

    navigator.clipboard.writeText(filled).then(() => showToast(translations[currentLang].toastCopied, 'info')).catch(err => showToast(translations[currentLang].toastCopyFailed, 'error'));
};

// Call init on load
document.addEventListener('DOMContentLoaded', () => {
    // Load cached custom font if any
    try {
        const fontData = localStorage.getItem('vb_custom_font_data');
        if (fontData) {
            const styleId = 'vb-custom-font-style';
            let styleEl = document.getElementById(styleId);
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = styleId;
                document.head.appendChild(styleEl);
            }
            styleEl.textContent = `
                @font-face {
                    font-family: 'CustomCachedFont';
                    src: url('${fontData}');
                }
            `;
        }
    } catch(e) {}

    if (window.initWelcomeScreen) window.initWelcomeScreen();
    if (window.updateUserIdentityUI) window.updateUserIdentityUI();
    // V2.9.3: Initialize rank display
    updateRankDisplay();
    // If user already has identity (returning user), auto-start tracking
    if (userIdentity && userIdentity.name && !userIdentity.isTemporary && !userIdentity.name.startsWith('Guest_')) {
        startUsageTracking(userIdentity);
    }
    // Mobile Host initialized via Popup Button now
});

// --- MOBILE HOST CONTROL (PEERJS) ---
let hostPeer = null;
let hostConn = [];

// Helper
const sanitizeKey = (name) => {
    return name.trim().replace(/[.#$\[\]\/]/g, '').replace(/\s+/g, '_').substring(0, 30);
};

window.setupMobileRoomLogic = () => {
    // Sync module-level userIdentity with window.userIdentity (welcome screen sets window version)
    if (!userIdentity && window.userIdentity) {
        userIdentity = window.userIdentity;
    }
    // Fallback: if still no userIdentity, try to build one from the room name input
    if (!userIdentity || !userIdentity.name) {
        const roomNameInput = document.getElementById('remoteRoomName');
        const fallbackName = roomNameInput ? roomNameInput.value.trim() : '';
        if (fallbackName) {
            userIdentity = { name: fallbackName, province: 'Unknown' };
            window.userIdentity = userIdentity;
            localStorage.setItem('userIdentity', JSON.stringify(userIdentity));
        } else {
            console.warn('setupMobileRoomLogic: No user identity or room name found');
            return;
        }
    }

    // Always generate a NEW random roomID (never cache — prevents ID collision between users)
    const newRoomId = Math.floor(100000 + Math.random() * 900000).toString();
    window.initMobileHost(newRoomId);
};

window.initMobileHost = (customRoomId) => {
    // Generate simple 6-digit Room ID if not provided
    const roomId = customRoomId || Math.floor(100000 + Math.random() * 900000).toString();
    // Deterministic Peer ID
    const peerId = `fcp-v2-host-${roomId}`;

    // Update UI
    const roomInput = document.getElementById('remoteRoomId');
    if (roomInput) roomInput.value = roomId;

    // Generate Link
    let baseUrl = window.location.href.substring(0, window.location.href.lastIndexOf('/')) + '/OBSScorePhone.html';
    if (window.location.href.endsWith('/')) baseUrl = window.location.href + 'OBSScorePhone.html';
    const fullUrl = `${baseUrl}?room=${roomId}`;

    const qrContainer = document.getElementById('remoteQrCode');
    // Generate QR code using QRCode library or fallback to API
    if (qrContainer) {
        qrContainer.innerHTML = '';
        if (window.QRCode) {
            new QRCode(qrContainer, {
                text: fullUrl,
                width: 150,
                height: 150,
                colorDark: '#000000',
                colorLight: '#ffffff'
            });
        } else {
            // Fallback: API-based QR code as <img>
            const img = document.createElement('img');
            img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(fullUrl)}`;
            img.alt = 'QR Code';
            img.width = 150;
            img.height = 150;
            qrContainer.appendChild(img);
        }
    }

    const mobileLinkInput = document.getElementById('mobileLinkInput');
    if (mobileLinkInput) mobileLinkInput.value = fullUrl;

    // --- WRITE TO FIREBASE (Compliant with FIREBASE_GUIDELINE.md) ---
    if (userIdentity && userIdentity.name && window.firebase) {
        const key = `mobile_${sanitizeKey(userIdentity.name)}`;
        const roomData = {
            nameMobile: userIdentity.name,
            platform: "Mobile",
            ID: window.myUserID || userIdentity.ID || '',
            roomID: roomId,
            Mobile: "off"
        };

        firebase.database().ref(`obs_rooms_score/${key}`).set(roomData)
            .then(() => console.log("Room data saved to Firebase:", key))
            .catch(err => console.error("Firebase save error:", err));

        // Remove on disconnect
        firebase.database().ref(`obs_rooms_score/${key}`).onDisconnect().remove();
    }

    // Init Peer
    if (!window.Peer) {
        console.error("PeerJS not loaded");
        return;
    }

    // Destroy existing if any
    if (hostPeer) hostPeer.destroy();

    hostPeer = new Peer(peerId);

    hostPeer.on('open', (id) => {
        console.log('Host initialized with ID:', id);
        const statusEl = document.getElementById('remoteStatusText');
        if (statusEl) {
            statusEl.innerText = "Ready to connect";
            statusEl.style.color = "#22c55e"; // Green
        }
    });

    hostPeer.on('connection', (conn) => {
        console.log('New connection from:', conn.peer);
        hostConn.push(conn);
        setupConnection(conn);

        // Send initial state
        setTimeout(() => window.broadcastToMobile(), 500);

        const statusEl = document.getElementById('remoteStatusText');
        if (statusEl) {
            statusEl.innerText = `Connected: ${hostConn.length} device(s)`;
            statusEl.style.color = "#22c55e";
        }

        // Update Firebase Mobile status to "on"
        const identity = window.userIdentity || userIdentity;
        if (identity && identity.name && window.firebase) {
            const key = `mobile_${sanitizeKey(identity.name)}`;
            firebase.database().ref(`obs_rooms_score/${key}/Mobile`).set('on')
                .catch(() => {});
        }
    });

    hostPeer.on('error', (err) => {
        console.error('Peer error:', err);
        // Handle ID collision if strict
    });
};

function setupConnection(conn) {
    conn.on('data', (data) => {
        console.log('Received data:', data);
        handleMobileCommand(data);
    });

    conn.on('close', () => {
        hostConn = hostConn.filter(c => c !== conn);
        const statusEl = document.getElementById('remoteStatusText');
        if (statusEl) {
            statusEl.innerText = hostConn.length > 0 ? `Connected: ${hostConn.length} device(s)` : "Waiting...";
            if (hostConn.length === 0) {
                statusEl.style.color = "var(--warning-color)";
                
                // Update Firebase Mobile status to "off"
                const identity = window.userIdentity || userIdentity;
                if (identity && identity.name && window.firebase) {
                    const key = `mobile_${sanitizeKey(identity.name)}`;
                    firebase.database().ref(`obs_rooms_score/${key}/Mobile`).set('off')
                        .catch(() => {});
                }
            }
        }
    });
}

window.broadcastToMobile = () => {
    if (!hostConn.length) return;

    // Get Actions for Mobile
    const actionSettings = JSON.parse(localStorage.getItem('actionButtonSettings') || '[]');
    const actions = actionSettings.map((btn, index) => ({
        name: btn.name || `Action ${index + 1}`,
        index: index + 1,
        backgroundColor: btn.backgroundColor || '#374151'
    })).filter(a => a.name);

    // Get current Match ID
    const matchIdEl = document.getElementById('matchID');
    const currentMatchId = matchIdEl ? matchIdEl.textContent : "1";

    const bibOverrideA = document.getElementById('bibOverrideA');
    const isBibActiveA = bibOverrideA && bibOverrideA.checked;
    const effectiveColorA1 = isBibActiveA ? (localStorage.getItem('bib_active_color_a') || '#84cc16') : masterTeamA.color1;

    const bibOverrideB = document.getElementById('bibOverrideB');
    const isBibActiveB = bibOverrideB && bibOverrideB.checked;
    const effectiveColorB1 = isBibActiveB ? (localStorage.getItem('bib_active_color_b') || '#f97316') : masterTeamB.color1;

    const state = {
        type: 'stateUpdate', // FIXED: Match OBSScorePhone.html
        matchId: currentMatchId, // Added Match ID
        teamA: {
            name: masterTeamA.name,
            score: masterTeamA.score,
            score2: masterTeamA.score2,
            color: effectiveColorA1, // FIXED: Mobile expects 'color', not 'color1'
            color2: masterTeamA.color2
        },
        teamB: {
            name: masterTeamB.name,
            score: masterTeamB.score,
            score2: masterTeamB.score2,
            color: effectiveColorB1, // FIXED: Mobile expects 'color'
            color2: masterTeamB.color2
        },
        timer: elements.timerText.textContent,
        half: elements.halfText.textContent,
        injury: elements.injuryTimeDisplay.textContent,
        isPaused: !interval,
        actions: actions, // Added Actions List
        sport: localStorage.getItem('vb_sport') || 'volleyball',
        vbEnabled: localStorage.getItem('vb_enabled') !== 'false'
    };

    hostConn.forEach(conn => {
        if (conn.open) conn.send(state);
    });
};

function handleMobileCommand(data) {
    console.log("Mobile Command:", data);

    // Normalize type to lowercase for safety
    const type = (data.type || '').toLowerCase();

    switch (type) {
        case 'score':
            // { type: 'score', team, delta, isSub }
            if (data.isSub) {
                changeScore2(data.team, data.delta);
            } else {
                changeScore(data.team, data.delta);
            }
            break;

        case 'undo':
            undoLastScore();
            break;

        case 'swap':
            swapTeams();
            break;

        case 'resetscores':
            resetScore();
            break;

        case 'resetscores2':
            resetScore2();
            break;

        case 'timer':
            // { type, val, action, name }
            if (data.action === 'playpause') {
                if (interval) stopTimer(); else startTimer({ remote: true });
            } else if (data.action === 'reset') {
                // USER REQUEST: Reset to Zero, not Start Time
                resetToZero();
            } else if (data.action === 'half') {
                toggleHalf();
            }
            break;

        case 'obs':
            // { type: 'obs', action: 'saveReplay' | 'scene', name: 'SceneName' }
            if (obs) {
                if (data.action === 'saveReplay') {
                    obs.call('SaveReplayBuffer')
                        .then(() => showToast("📹 Replay Saved! (from Mobile)", "success"))
                        .catch(err => {
                            console.error("Replay Error", err);
                            showToast("Save Replay Failed", "error");
                        });
                } else if (data.action === 'scene' && data.name) {
                    // Map generic mobile names to Configured names
                    let targetScene = data.name;
                    if (data.name === 'MainScene') {
                        targetScene = localStorage.getItem('obsMainSceneName') || 'MainScene';
                    } else if (data.name === 'SceneReplay') {
                        targetScene = localStorage.getItem('obsReplaySceneName') || 'SceneReplay';
                    }

                    obs.call('SetCurrentProgramScene', { sceneName: targetScene })
                        .then(() => showToast(`🎬 Switched to ${targetScene} (from Mobile)`, "success"))
                        .catch(err => {
                            console.error("Scene Error", err);
                            showToast("Switch Scene Failed", "error");
                        });
                }
            }
            break;

        case 'updateteam':
            // { type: 'updateTeam', team, name, color1, color2 }
            if (data.team === 'A') {
                const renamed = data.name !== masterTeamA.name;
                const carried = teamLibrary.get(masterTeamA.name);
                updateTeamUI('A', data.name, masterTeamA.logoFile, data.color1, data.color2);
                if (renamed) saveMobileTeam('A', carried);
            } else if (data.team === 'B') {
                const renamed = data.name !== masterTeamB.name;
                const carried = teamLibrary.get(masterTeamB.name);
                updateTeamUI('B', data.name, masterTeamB.logoFile, data.color1, data.color2);
                if (renamed) saveMobileTeam('B', carried);
            }
            break;

        case 'actionbtn':
            // { type: 'actionBtn', index }
            if (data.index) {
                triggerAction(data.index);
            }
            break;

        case 'loadmatch': // loadMatch from mobile
            if (data.val) {
                // Update match ID input value (applyMatch reads .value)
                if (elements.matchID) elements.matchID.value = data.val;
                // Also update display text
                const matchIdEl = document.getElementById('matchID');
                if (matchIdEl) matchIdEl.textContent = data.val;
                const pcMatchBtn = document.getElementById('pcMatchIdBtn');
                if (pcMatchBtn) pcMatchBtn.textContent = data.val;
                // Actually load the match data
                applyMatch();
            }
            break;

        case 'requeststate':
            // Already broadcasts, no need to broadcast again below
            broadcastToMobile();
            return; // Return early to skip the broadcast below
    }

    // Broadcast updated state back to mobile after handling any command
    setTimeout(() => { if (window.broadcastToMobile) window.broadcastToMobile(); }, 200);
}



// V2.9.2: Trigger Action from Mobile or PC
window.triggerAction = async (index) => {
    const settings = JSON.parse(localStorage.getItem('actionButtonSettings') || '[]');
    const btn = settings[index - 1]; // Index is 1-based

    if (!btn || !obs) return;

    // Normalize actionType to lowercase for case-insensitive matching
    const actionType = (btn.actionType || '').toLowerCase();

    try {
        if (actionType === 'scene') {
            await obs.call('SetCurrentProgramScene', { sceneName: btn.targetSource });
            showToast(`Switched to scene: ${btn.targetSource}`, 'success');
        }
        else if (actionType === 'playgroup') {
            await runPlayGroupAction(btn.playGroupAction, btn.playGroupName);
            showToast(playGroupToastText(btn.playGroupAction, btn.playGroupName), 'success');
        }
        else if (actionType === 'toggle' || actionType === 'show' || actionType === 'hide') {
            try {
                let enabled = true;
                if (actionType === 'show') enabled = true;
                else if (actionType === 'hide') enabled = false;
                else if (actionType === 'toggle') {
                    enabled = !(await getSourceVisibility(btn.targetSource, btn.targetScene || ''));
                }
                await setSourceVisibility(btn.targetSource, enabled, btn.targetScene || '');
                showToast(`${btn.actionType} source: ${btn.targetSource}`, 'success');
            } catch (itemIdErr) {
                console.error("Item ID Error", itemIdErr);
                showToast(`Source not found in target scene(s)`, 'error');
            }
        }
    } catch (err) {
        console.error("Action Error:", err);
        showToast(`Action Failed: ${err.message || err.error}`, 'error');
    }
};

// ── Volleyball Module Add-on ──────────────────────────────────────────
// Expose the module-scoped obs instance so volleyball_module_v2.js can
// call obs.call() via window.fcpOBS (avoids window.obs which doesn't exist).
window.fcpOBS = obs;
// V2.9.5.8: score helpers for sport add-ons (snooker_module.js). Same path as the +/- buttons (undo, OBS, sync).
window.fcpChangeScore = changeScore;
window.fcpChangeScore2 = changeScore2;
window.runPlayScoreAction = runPlayScoreAction;
window.fcpCreateObsSource = createObsSource; // V2.9.6.0: source manager (dock_shell.js)
if (!window.showToast) window.showToast = showToast;
// Also expose switchSettingsTab so the injected tab button can switch to it.
window.switchSettingsTab = switchSettingsTab;
window.getSheetData = () => sheetData;
import './volleyball_module_v2.js?v=2.9.6.1';
import './display_table_module.js?v=2.9.5.2';
import './snooker_module.js?v=2.9.6.1';
import './futsal_module.js?v=2.9.6.0b';
import './dock_shell.js?v=2.9.6.1e';

// ── Bib Color Overrides (เสื้อเอี้ยมชั่วคราว) ──────────────────────────
const initBibOverride = (team) => {
    const bibToggle = document.getElementById(`bibOverride${team}`);
    const bibColors = document.getElementById(`bibColors${team}`);
    const bibCustomColor = document.getElementById(`bibCustomColor${team}`);
    const colorInput = document.getElementById(`color${team}`);
    const defaultBibColor = team === 'A' ? '#84cc16' : '#f97316';

    if (bibToggle && colorInput) {
        // Clear stale active bib color selections on load to ensure clean state
        localStorage.removeItem(`bib_active_color_${team.toLowerCase()}`);

        bibToggle.addEventListener('change', e => {
            const masterTeam = team === 'A' ? masterTeamA : masterTeamB;
            if (e.target.checked) {
                if (bibColors) bibColors.style.display = 'flex';
                
                // Get active bib color
                const bibColor = localStorage.getItem(`bib_active_color_${team.toLowerCase()}`) || defaultBibColor;
                if (bibCustomColor) bibCustomColor.value = bibColor;
            } else {
                if (bibColors) bibColors.style.display = 'none';
            }
            
            // Just update team UI which will route the effective color properly
            updateTeamUI(team, masterTeam.name, masterTeam.logoFile, masterTeam.color1, masterTeam.color2);
        });

        if (bibCustomColor) {
            const handleCustomColor = e => {
                localStorage.setItem(`bib_active_color_${team.toLowerCase()}`, e.target.value);
                if (bibToggle.checked) {
                    const masterTeam = team === 'A' ? masterTeamA : masterTeamB;
                    updateTeamUI(team, masterTeam.name, masterTeam.logoFile, masterTeam.color1, masterTeam.color2);
                }
            };
            bibCustomColor.addEventListener('input', handleCustomColor);
            bibCustomColor.addEventListener('change', handleCustomColor);
        }

        if (bibColors) {
            const btns = bibColors.querySelectorAll('.bib-color-btn');
            btns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const color = btn.getAttribute('data-color');
                    localStorage.setItem(`bib_active_color_${team.toLowerCase()}`, color);
                    if (bibCustomColor) bibCustomColor.value = color;
                    if (bibToggle.checked) {
                        const masterTeam = team === 'A' ? masterTeamA : masterTeamB;
                        updateTeamUI(team, masterTeam.name, masterTeam.logoFile, masterTeam.color1, masterTeam.color2);
                    }
                });
            });
        }
    }
};

initBibOverride('A');
initBibOverride('B');

// Centered bib popup. The original hidden checkboxes and color keys remain the
// source of truth so OBS, swap-team, half-change and volleyball behavior stay intact.
let activeBibPopupTeam = null;
// The popup markup and CSS are also created here, so the bib picker still works when OBS shows
// a cached copy of the HTML page that does not contain them yet.
const ensureBibPopup = () => {
    if (!document.getElementById('bibPopupStyle')) {
        const style = document.createElement('style');
        style.id = 'bibPopupStyle';
        style.textContent = `
            #bibColorsA, #bibColorsB { display: none !important; }
            .bib-popup-modal { position:fixed; inset:0; display:none; align-items:center; justify-content:center; padding:12px; background:rgba(0,0,0,.68); z-index:10005; box-sizing:border-box; }
            .bib-popup-modal.is-open { display:flex; }
            .bib-popup-card { width:min(350px,100%); max-height:calc(100vh - 24px); overflow:auto; background:#1e293b; border:1px solid rgba(255,255,255,.15); border-radius:16px; padding:18px; box-shadow:0 20px 50px rgba(0,0,0,.65); color:#f8fafc; box-sizing:border-box; }
            .bib-color-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; }
            .bib-modal-preset-btn { height:40px; min-height:40px; border-radius:8px; border:3px solid transparent; cursor:pointer; font-weight:800; }
            .bib-modal-preset-btn.is-selected { border-color:#fff; box-shadow:0 0 0 2px #38bdf8; }`;
        document.head.appendChild(style);
    }
    if (document.getElementById('bibOverridePopup')) return;
    const presets = [['#84cc16', 'เขียว', '#172033'], ['#f97316', 'ส้ม', '#fff'], ['#ffffff', 'ขาว', '#172033'], ['#eab308', 'เหลือง', '#172033'],
        ['#06b6d4', 'ฟ้า', '#fff'], ['#ef4444', 'แดง', '#fff'], ['#ec4899', 'ชมพู', '#fff'], ['#3b82f6', 'น้ำเงิน', '#fff']];
    const popup = document.createElement('div');
    popup.id = 'bibOverridePopup';
    popup.className = 'bib-popup-modal';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.innerHTML = `
        <div class="bib-popup-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.1)">
                <div><h3 id="bibModalTitle" style="margin:0;font-size:1rem">🎽 เสื้อเอี้ยม - ทีม A</h3><span style="font-size:.75rem;color:#94a3b8">ใช้สีชั่วคราวแทนสีเสื้อหลัก</span></div>
                <button type="button" id="bibModalCloseBtn" class="btn-secondary" aria-label="ปิด">✕</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(15,23,42,.7);padding:12px;border-radius:10px;margin-bottom:14px">
                <div><strong style="font-size:.85rem">สถานะเสื้อเอี้ยม</strong><div id="bibModalStatusText" style="font-size:.75rem;color:#94a3b8;margin-top:2px">ปิดใช้งาน</div></div>
                <button type="button" id="bibModalToggleBtn" class="btn-success">เปิดเอี้ยม</button>
            </div>
            <div class="bib-color-grid">${presets.map(([c, n, t]) => `<button type="button" class="bib-modal-preset-btn" data-color="${c}" style="background:${c};color:${t}">${n}</button>`).join('')}</div>
            <div style="display:flex;align-items:center;gap:10px;background:rgba(0,0,0,.25);padding:9px;border-radius:9px;margin-top:12px">
                <span style="font-size:.8rem;color:#94a3b8;flex:1">สีอื่น:</span><input type="color" id="bibModalCustomColor" value="#84cc16" style="width:42px;height:34px;border:0;background:transparent"><code id="bibModalHexCode">#84CC16</code>
            </div>
            <button type="button" id="bibModalDoneBtn" class="btn-secondary" style="width:100%;margin-top:14px">เสร็จสิ้น</button>
        </div>`;
    document.body.appendChild(popup);
};
ensureBibPopup();
const popupBibDefault = team => team === 'A' ? '#84cc16' : '#f97316';
const popupBibColor = team => localStorage.getItem(`bib_active_color_${team.toLowerCase()}`) || popupBibDefault(team);
const refreshBibPopup = () => {
    if (!activeBibPopupTeam) return;
    const toggle = document.getElementById(`bibOverride${activeBibPopupTeam}`);
    const color = popupBibColor(activeBibPopupTeam);
    document.getElementById('bibModalTitle').textContent = `🎽 เสื้อเอี้ยม - ทีม ${activeBibPopupTeam}`;
    document.getElementById('bibModalStatusText').textContent = toggle.checked ? 'เปิดใช้งาน (ใช้สีเสื้อเอี้ยม)' : 'ปิดใช้งาน (ใช้สีเสื้อทีมปกติ)';
    const button = document.getElementById('bibModalToggleBtn');
    button.textContent = toggle.checked ? 'ปิดเอี้ยม' : 'เปิดเอี้ยม';
    button.className = toggle.checked ? 'btn-danger' : 'btn-success';
    document.getElementById('bibModalCustomColor').value = color;
    document.getElementById('bibModalHexCode').textContent = color.toUpperCase();
    document.querySelectorAll('.bib-modal-preset-btn').forEach(item => item.classList.toggle('is-selected', item.dataset.color.toLowerCase() === color.toLowerCase()));
};
const closeBibPopup = () => {
    document.getElementById('bibOverridePopup')?.classList.remove('is-open');
    activeBibPopupTeam = null;
};
const openBibPopup = team => {
    activeBibPopupTeam = team;
    refreshBibPopup();
    document.getElementById('bibOverridePopup')?.classList.add('is-open');
};
const setPopupBibColor = color => {
    if (!activeBibPopupTeam || !/^#[0-9a-f]{6}$/i.test(color)) return;
    const toggle = document.getElementById(`bibOverride${activeBibPopupTeam}`);
    localStorage.setItem(`bib_active_color_${activeBibPopupTeam.toLowerCase()}`, color);
    const hiddenPicker = document.getElementById(`bibCustomColor${activeBibPopupTeam}`);
    if (hiddenPicker) hiddenPicker.value = color;
    if (!toggle.checked) toggle.checked = true;
    toggle.dispatchEvent(new Event('change'));
    refreshBibPopup();
};
['A','B'].forEach(team => {
    const toggle = document.getElementById(`bibOverride${team}`);
    const label = toggle?.closest('label');
    label?.addEventListener('click', event => { event.preventDefault(); openBibPopup(team); });
    toggle?.addEventListener('change', () => { if (activeBibPopupTeam === team) refreshBibPopup(); });
});
document.getElementById('bibModalToggleBtn')?.addEventListener('click', () => {
    if (!activeBibPopupTeam) return;
    const toggle = document.getElementById(`bibOverride${activeBibPopupTeam}`);
    toggle.checked = !toggle.checked;
    toggle.dispatchEvent(new Event('change'));
});
document.querySelectorAll('.bib-modal-preset-btn').forEach(item => item.addEventListener('click', () => setPopupBibColor(item.dataset.color)));
document.getElementById('bibModalCustomColor')?.addEventListener('input', event => setPopupBibColor(event.target.value));
document.getElementById('bibModalCloseBtn')?.addEventListener('click', closeBibPopup);
document.getElementById('bibModalDoneBtn')?.addEventListener('click', closeBibPopup);
document.getElementById('bibOverridePopup')?.addEventListener('click', event => { if (event.target.id === 'bibOverridePopup') closeBibPopup(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && activeBibPopupTeam) closeBibPopup(); });

// V2.9.5.8: Gear button on each team card -> primary/secondary color + bib (เสื้อเอี้ยม).
// The original hidden inputs (#colorA, #colorA2, #bibOverrideA, #bibCustomColorA ...)
// stay the source of truth, so OBS, swap-team and saved team colors work unchanged.
let activeTeamSettings = null;
const tsColorTimers = {};
const tsModal = document.getElementById('teamSettingsModal');
const tsEl = id => document.getElementById(id);
const refreshTeamSettings = () => {
    if (!activeTeamSettings || !tsModal) return;
    const team = activeTeamSettings;
    const master = team === 'A' ? masterTeamA : masterTeamB;
    const color1 = tsEl(`color${team}`)?.value || '#ffffff';
    const color2 = tsEl(`color${team}2`)?.value || '#000000';
    const bibOn = !!tsEl(`bibOverride${team}`)?.checked;
    const bibColor = popupBibColor(team);
    tsEl('tsTitle').textContent = `⚙️ ตั้งค่าทีม ${team}${master?.name ? ' — ' + master.name.replace(/\//g, ' ') : ''}`;
    tsEl('tsColor1').value = color1; tsEl('tsColor1Hex').textContent = color1.toUpperCase();
    tsEl('tsColor2').value = color2; tsEl('tsColor2Hex').textContent = color2.toUpperCase();
    const color3 = master?.color3 || '';
    if (tsEl('tsColor3')) {
        tsEl('tsColor3').value = color3 || '#ffffff';
        tsEl('tsColor3Hex').textContent = color3 ? color3.toUpperCase() : 'ไม่ใช้';
    }
    tsEl('tsBibToggle').checked = bibOn;
    tsEl('tsBibColors').classList.toggle('is-on', bibOn);
    tsEl('tsBibCustom').value = bibColor;
    tsModal.querySelectorAll('#tsBibColors button').forEach(b => b.classList.toggle('is-selected', b.dataset.color.toLowerCase() === bibColor.toLowerCase()));
    // Kit pattern tiles, previewed with this team's colours
    const grid = tsEl('tsPatternGrid');
    if (grid) {
        const card = tsEl(`mbCard${team}`);
        const shown = card ? getComputedStyle(card).getPropertyValue('--team-color').trim() : color1;
        grid.style.setProperty('--team-color', shown || color1);
        grid.style.setProperty('--team-color2', color2);
        if (color3) grid.style.setProperty('--team-color3', color3); else grid.style.removeProperty('--team-color3');
        const current = getKitPattern(team, master?.name);
        if (!grid.childElementCount) {
            grid.innerHTML = kitPatternList().map(([id, label]) =>
                `<button type="button" class="ts-pat-tile" data-pattern="${id}" title="${label}"><div class="sw"><div class="kit-pat pat-${id}"></div></div><span>${label}</span></button>`).join('');
            grid.querySelectorAll('.ts-pat-tile').forEach(tile => tile.addEventListener('click', () => {
                if (!activeTeamSettings) return;
                const m = activeTeamSettings === 'A' ? masterTeamA : masterTeamB;
                setKitPattern(activeTeamSettings, m?.name, tile.dataset.pattern);
                refreshTeamSettings();
            }));
        }
        grid.querySelectorAll('.ts-pat-tile').forEach(tile => tile.classList.toggle('is-selected', tile.dataset.pattern === current));
    }
};
const openTeamSettings = team => {
    if (!tsModal) return;
    activeTeamSettings = team;
    refreshTeamSettings();
    tsModal.classList.add('is-open');
};
const closeTeamSettings = () => {
    tsModal?.classList.remove('is-open');
    activeTeamSettings = null;
};
const setTeamColorFromSettings = (which, value) => {
    if (!activeTeamSettings || !/^#[0-9a-f]{6}$/i.test(value)) return;
    if (which === 3) return setTeamColor3(activeTeamSettings, value);
    const input = tsEl(which === 1 ? `color${activeTeamSettings}` : `color${activeTeamSettings}2`);
    if (!input) return;
    input.value = value;
    // Update directly (not through the debounced input handlers, which could
    // overwrite the other colour when both are changed quickly).
    // Both pickers are read when the short timer fires, so OBS gets one update per pause.
    const team = activeTeamSettings;
    clearTimeout(tsColorTimers[team]);
    tsColorTimers[team] = setTimeout(() => {
        const master = team === 'A' ? masterTeamA : masterTeamB;
        const c1 = tsEl(`color${team}`)?.value || master.color1;
        const c2 = tsEl(`color${team}2`)?.value || master.color2;
        updateTeamUI(team, master.name, master.logoFile, c1, c2);
    }, 150);
    tsEl(which === 1 ? 'tsColor1Hex' : 'tsColor2Hex').textContent = value.toUpperCase();
    const grid = tsEl('tsPatternGrid');
    if (grid) grid.style.setProperty(which === 1 ? '--team-color' : '--team-color2', value);
};
// Third colour: '' = not used (three-colour patterns then use the secondary colour).
function setTeamColor3(team, value) {
    const master = team === 'A' ? masterTeamA : masterTeamB;
    master.color3 = value || '';
    clearTimeout(tsColorTimers[team + '3']);
    tsColorTimers[team + '3'] = setTimeout(() => updateTeamUI(team, master.name, master.logoFile, master.color1, master.color2), 150);
    if (tsEl('tsColor3Hex')) tsEl('tsColor3Hex').textContent = value ? value.toUpperCase() : 'ไม่ใช้';
    const grid = tsEl('tsPatternGrid');
    if (grid) { if (value) grid.style.setProperty('--team-color3', value); else grid.style.removeProperty('--team-color3'); }
}
const setBibColorFromSettings = color => {
    if (!activeTeamSettings || !/^#[0-9a-f]{6}$/i.test(color)) return;
    const picker = tsEl(`bibCustomColor${activeTeamSettings}`);
    if (picker) {
        picker.value = color;
        picker.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
        localStorage.setItem(`bib_active_color_${activeTeamSettings.toLowerCase()}`, color);
    }
    refreshTeamSettings();
};
document.querySelectorAll('.mb-gear').forEach(btn => btn.addEventListener('click', event => {
    event.stopPropagation();
    openTeamSettings(btn.dataset.team);
}));
tsEl('tsColor1')?.addEventListener('input', e => setTeamColorFromSettings(1, e.target.value));
tsEl('tsColor2')?.addEventListener('input', e => setTeamColorFromSettings(2, e.target.value));
tsEl('tsColor3')?.addEventListener('input', e => setTeamColorFromSettings(3, e.target.value));
tsEl('tsColor3Clear')?.addEventListener('click', () => { if (activeTeamSettings) setTeamColor3(activeTeamSettings, ''); });
tsEl('tsBibToggle')?.addEventListener('change', e => {
    if (!activeTeamSettings) return;
    const toggle = tsEl(`bibOverride${activeTeamSettings}`);
    if (!toggle) return;
    toggle.checked = e.target.checked;
    toggle.dispatchEvent(new Event('change'));
    refreshTeamSettings();
});
tsModal?.querySelectorAll('#tsBibColors button').forEach(b => b.addEventListener('click', () => setBibColorFromSettings(b.dataset.color)));
tsEl('tsBibCustom')?.addEventListener('input', e => setBibColorFromSettings(e.target.value));
tsEl('tsCloseBtn')?.addEventListener('click', closeTeamSettings);
tsEl('tsDoneBtn')?.addEventListener('click', closeTeamSettings);
tsModal?.addEventListener('click', event => { if (event.target === tsModal) closeTeamSettings(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && activeTeamSettings) closeTeamSettings(); });

// --- Global helper actions for welcome screen guest & reset ---
window.enterAsGuest = () => {
    const tempIdentity = {
        name: 'Guest_' + Math.floor(1000 + Math.random() * 9000),
        province: 'Unknown',
        platform: 'PC',
        ID: 'TEMP' + Math.floor(10000 + Math.random() * 90000),
        isTemporary: true
    };
    localStorage.setItem('userIdentity', JSON.stringify(tempIdentity));
    localStorage.setItem('machineIdentityName', tempIdentity.name);
    window.userIdentity = tempIdentity;
    
    try {
        updateUserIdentityUI();
    } catch (e) { console.error("Error updating user identity UI:", e); }
    try {
        startUsageTracking(tempIdentity);
    } catch (e) { console.error("Error starting usage tracking:", e); }
    try {
        if (window.incrementVisitorCounter) window.incrementVisitorCounter();
    } catch (e) {}

    const screen = document.getElementById('welcomeScreen');
    if (screen) {
        screen.style.opacity = '0';
        setTimeout(() => { screen.style.display = 'none'; }, 500);
    }
};

window.resetStoredIdentity = () => {
    localStorage.removeItem('userIdentity');
    localStorage.removeItem('machineIdentityName');
    localStorage.removeItem('usageTracker');
    localStorage.removeItem('nameChangeLog');
    location.reload();
};

