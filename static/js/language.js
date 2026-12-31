import { setTypewriterEffect } from "./typewriter.js";
import { getCachedData, setCachedData } from '/static/js/services/cacheService.js';

const cacheKey_currentLang = "current_lang";
const cacheKey_langStrings = "lang_strings";
const defaultLang = "tr";

const aboutInfoContentsKey = "about.info.contents";
const aboutEducationContentsKey = "about.education.contents";

let currentLang = getCachedData(cacheKey_currentLang) || defaultLang;
if (!getCachedData(cacheKey_currentLang)) {
    setCachedData(cacheKey_currentLang, currentLang);
}

export async function loadStrings() {
    const cached = getCachedData(cacheKey_langStrings);
    if (cached && cached[currentLang]) {
        return cached[currentLang];
    }

    const response = await fetch("../static/assets/strings.json");
    const strings = await response.json();
    setCachedData(cacheKey_langStrings, strings);
    return strings[currentLang];
}

function resolveValue(obj, path) {
    const keys = path.split('.');
    let acc = obj;

    for (const key of keys) {
        if (acc == null) {
            return undefined;
        }
        acc = acc[key];
    }

    return acc;
}

function renderAboutKnowmeInfos(el, summaryParts) {
    el.innerHTML = summaryParts.map(p => `<p>${p}</p>`).join('<br>');
}

function renderAboutResumeEducations(el, items, type) {
    el.innerHTML = items.map(item => `
        <li class="${type}" data-type="${type}">
            <div class="${type}-years">
                <div class="end-year">${item.endYear}</div>
                <div class="start-year">${item.startYear}</div>
            </div>

            <div class="${type}-line">
                <div class="line-circle"></div>
                <div class="line-bar"></div>
                <div class="line-circle"></div>
            </div>

            <div class="${type}-explanation">
                <div class="explanation-title">${item.title}</div>
                <div class="explanation-company">${item.company}</div>

                <div class="explanation-summary">
                    ${item.summaryParts.map(p => `<p>${p}</p>`).join('<br>')}
                </div>
            </div>
        </li>
    `).join('');
}

export async function applyStrings() {
    document.documentElement.lang = getCurrentLang();

    const strings = await loadStrings();

    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.dataset.key;
        const value = resolveValue(strings, key);

        if (value == null) return;

        if (el.classList.contains("typewriter")) {
            setTypewriterEffect(el, value, 150, 2000);
            return;
        }

        if (key === aboutInfoContentsKey && Array.isArray(value)) {
            renderAboutKnowmeInfos(el, value);
            return;
        }

        if (key === aboutEducationContentsKey && Array.isArray(value)) {
            renderAboutResumeEducations(el, value, "education");
            return;
        }

        el.textContent = value;

    });
}

export function getCurrentLang() {
    return currentLang;
}

export function setCurrentLang(lang) {
    currentLang = lang;
    setCachedData(cacheKey_currentLang, lang)
}

export async function toggleLanguage() {
    const nextLang = getCurrentLang() === "en" ? "tr" : "en";
    setCurrentLang(nextLang);

    await applyStrings();
}