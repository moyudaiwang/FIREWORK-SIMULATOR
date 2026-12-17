/*
Copyright © 2026 - 2027 MoYu. All rights reserved.
本项目采用 Apache-2.0 许可证
简而言之，你可以自由使用、修改和分享本项目的代码，但前提是在其衍生作品中必须保留原始许可证和版权信息，并且必须以相同的许可证发布所有修改过的代码。
*/

"use strict";

// 轻量多语言运行时：零依赖、无构建，负责语言识别、文案查找与 DOM 替换。
(function initFireworksI18n(global) {
	const appConfig = global.FireworksAppConfig;
	const SUPPORTED = ["en", "fr", "de", "es", "zh-CN", "ja", "ko"];
	const FALLBACK = (appConfig && appConfig.defaultLanguage) || "en";
	const storageKey = appConfig ? appConfig.storageKey : "cm_fireworks_data";

	let locale = FALLBACK;
	const dicts = {};

	function getRegistry() {
		return global.__FIREWORKS_LOCALES__ || {};
	}

	function flatten(source, prefix, out) {
		Object.keys(source).forEach((key) => {
			const value = source[key];
			const flatKey = prefix ? `${prefix}.${key}` : key;
			if (value && typeof value === "object") {
				flatten(value, flatKey, out);
				return;
			}

			out[flatKey] = String(value);
		});
		return out;
	}

	function loadDict(code) {
		const source = getRegistry()[code];
		return source ? flatten(source, "", {}) : {};
	}

	function buildDicts() {
		SUPPORTED.forEach((code) => {
			dicts[code] = loadDict(code);
		});
	}

	function matchSupported(tag) {
		const normalized = String(tag || "").trim().toLowerCase();
		if (!normalized) {
			return "";
		}

		const exact = SUPPORTED.find((code) => code.toLowerCase() === normalized);
		if (exact) {
			return exact;
		}

		const base = normalized.split("-")[0];
		return SUPPORTED.find((code) => code.toLowerCase().split("-")[0] === base) || "";
	}

	function readSavedLocale() {
		try {
			const serialized = global.localStorage.getItem(storageKey);
			if (!serialized) {
				return "";
			}

			const parsed = JSON.parse(serialized);
			const saved = parsed && parsed.data && parsed.data.config && parsed.data.config.language;
			return SUPPORTED.includes(saved) ? saved : "";
		} catch (error) {
			return "";
		}
	}

	function resolveLocale(preferred) {
		if (SUPPORTED.includes(preferred)) {
			return preferred;
		}

		const saved = readSavedLocale();
		if (saved) {
			return saved;
		}

		const navigatorLanguages = (global.navigator && (global.navigator.languages || [global.navigator.language])) || [];
		for (const tag of navigatorLanguages) {
			const matched = matchSupported(tag);
			if (matched) {
				return matched;
			}
		}

		return FALLBACK;
	}

	function t(key, params) {
		const current = dicts[locale] || {};
		const fallback = dicts[FALLBACK] || {};
		let raw = current[key];
		if (raw === undefined) {
			raw = fallback[key];
		}
		if (raw === undefined) {
			raw = key;
		}

		if (!params) {
			return raw;
		}

		return raw.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
	}

	function applyToDom(root) {
		const scope = root || document;
		scope.querySelectorAll("[data-i18n]").forEach((node) => {
			node.textContent = t(node.getAttribute("data-i18n"));
		});
		scope.querySelectorAll("[data-i18n-attr]").forEach((node) => {
			node.getAttribute("data-i18n-attr")
				.split(";")
				.forEach((pair) => {
					const [attribute, key] = pair.split(":").map((part) => part.trim());
					if (attribute && key) {
						node.setAttribute(attribute, t(key));
					}
				});
		});
	}

	function syncDocument() {
		document.documentElement.lang = locale;
		document.title = t("common.app.title");
	}

	function init(preferred) {
		buildDicts();
		locale = resolveLocale(preferred);
		syncDocument();
		applyToDom();
		return locale;
	}

	function setLocale(next) {
		if (!SUPPORTED.includes(next)) {
			return locale;
		}

		locale = next;
		syncDocument();
		applyToDom();
		global.dispatchEvent(new CustomEvent("i18n:change", { detail: { locale } }));
		return locale;
	}

	global.FireworksI18n = Object.freeze({
		SUPPORTED: Object.freeze(SUPPORTED.slice()),
		FALLBACK,
		init,
		t,
		setLocale,
		applyToDom,
		getLocale: () => locale,
	});
})(window);
