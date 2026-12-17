"use strict";

(function initFireworksAppStore(global) {
	const appConfig = global.FireworksAppConfig;
	const qualityValues = new Set(Object.values(appConfig.qualityLevels).map(String));
	const skyLightingValues = new Set(Object.values(appConfig.skyLightingModes).map(String));
	const scaleFactorValues = new Set(appConfig.scaleFactorOptions.map((value) => value.toFixed(2)));
	const launchAngleValues = new Set(appConfig.launchAngleOptions.map(String));
	const musicModeValues = new Set(appConfig.musicModeOptions.map((option) => option.value));
	const musicTrackValues = new Set(appConfig.musicTracks);
	const shellSizeValues = new Set(["0", "1", "2", "3", "4", "5"]);
	const languageValues = new Set(appConfig.languages.map((item) => item.code));
	const legacyStorageKey = "schemaVersion";

	function isObject(value) {
		return value !== null && typeof value === "object" && !Array.isArray(value);
	}

	function asBoolean(value, fallback) {
		return typeof value === "boolean" ? value : fallback;
	}

	function asString(value, fallback) {
		return typeof value === "string" && value.trim() ? value : fallback;
	}

	function asAllowedString(value, allowedValues, fallback) {
		return allowedValues.has(String(value)) ? String(value) : fallback;
	}

	function asScaleFactor(value, fallback) {
		const parsed = Number(value);
		if (!Number.isFinite(parsed)) {
			return fallback;
		}

		const normalizedValue = parsed.toFixed(2);
		return scaleFactorValues.has(normalizedValue) ? parsed : fallback;
	}

	function asClampedNumber(value, fallback, min, max) {
		const parsed = Number(value);
		if (!Number.isFinite(parsed)) {
			return fallback;
		}

		return Math.min(Math.max(parsed, min), max);
	}

	function normalizeBackground(rawBackground, fallbackBackground, inferConfiguredFromValue = false) {
		const fallback =
			fallbackBackground ||
			({
				mode: "none",
				value: "",
				configured: false,
			});

		if (!isObject(rawBackground)) {
			return { ...fallback };
		}

		const value = typeof rawBackground.value === "string" ? rawBackground.value.trim() : "";
		if (!value) {
			return {
				mode: "none",
				value: "",
				configured: false,
			};
		}

		return {
			mode: rawBackground.mode === "style" ? "style" : "image",
			value,
			configured: typeof rawBackground.configured === "boolean" ? rawBackground.configured : inferConfiguredFromValue,
		};
	}

	function buildDefaultConfig(runtime) {
		let defaultShellSize = "2";
		if (runtime.isDesktop) {
			defaultShellSize = "3";
		} else if (runtime.isHeader) {
			defaultShellSize = "1.2";
		}

		return {
			quality: String(runtime.isHighEndDevice ? appConfig.qualityLevels.high : appConfig.qualityLevels.normal),
			shell: "Random",
			size: defaultShellSize,
			launchAngle: "5",
			wordShell: false,
			wordShellConfigured: false,
			wordText: appConfig.defaultWords.join("#"),
			autoLaunch: true,
			finale: true,
			skyLighting: String(appConfig.skyLightingModes.normal),
			hideControls: runtime.isHeader,
			longExposure: false,
			scaleFactor: runtime.defaultScaleFactor,
			musicMode: "sequential",
			musicTrack: appConfig.musicDefaultTrack,
			musicVolume: appConfig.musicDefaultVolume,
			sfxVolume: appConfig.sfxDefaultVolume,
			snowLevel: 0,
			// 空值表示「用户尚未选择语言」，首次访问由运行时按浏览器语言识别（识别失败回退 defaultLanguage）
			language: "",
		};
	}

	function normalizeConfig(rawConfig, defaultConfig) {
		const config = isObject(rawConfig) ? rawConfig : {};
		return {
			quality: asAllowedString(config.quality, qualityValues, defaultConfig.quality),
			shell: asString(config.shell, defaultConfig.shell),
			size: asAllowedString(config.size, shellSizeValues, defaultConfig.size),
			launchAngle: asAllowedString(config.launchAngle, launchAngleValues, defaultConfig.launchAngle),
			wordShell: asBoolean(config.wordShell, defaultConfig.wordShell),
			wordShellConfigured: asBoolean(config.wordShellConfigured, defaultConfig.wordShellConfigured),
			wordText: typeof config.wordText === "string" ? config.wordText : defaultConfig.wordText,
			autoLaunch: asBoolean(config.autoLaunch, defaultConfig.autoLaunch),
			finale: asBoolean(config.finale, defaultConfig.finale),
			skyLighting: asAllowedString(config.skyLighting, skyLightingValues, defaultConfig.skyLighting),
			hideControls: asBoolean(config.hideControls, defaultConfig.hideControls),
			longExposure: asBoolean(config.longExposure, defaultConfig.longExposure),
			scaleFactor: asScaleFactor(config.scaleFactor, defaultConfig.scaleFactor),
			musicMode: asAllowedString(config.musicMode, musicModeValues, defaultConfig.musicMode),
			musicTrack: asAllowedString(config.musicTrack, musicTrackValues, defaultConfig.musicTrack),
			musicVolume: asClampedNumber(config.musicVolume, defaultConfig.musicVolume, 0, 1),
			sfxVolume: asClampedNumber(config.sfxVolume, defaultConfig.sfxVolume, 0, 1),
			snowLevel: asClampedNumber(config.snowLevel, defaultConfig.snowLevel, 0, 1),
			language: asAllowedString(config.language, languageValues, defaultConfig.language),
		};
	}

	function normalizeLegacyWordShellConfig(rawConfig, defaultConfig) {
		return {
			...normalizeConfig(rawConfig, defaultConfig),
			wordShell: false,
			wordShellConfigured: false,
		};
	}

	function createDefaultState(runtime) {
		return {
			paused: true,
			// 默认静音：首次进入页面不发声，图标显示为静音，由用户点击声音按钮开启
			soundEnabled: false,
			menuOpen: false,
			openHelpTopic: null,
			languageMenuOpen: false,
			fullscreen: runtime.fullscreen,
			config: buildDefaultConfig(runtime),
			background: {
				mode: "none",
				value: "",
				configured: false,
			},
		};
	}

	function readLegacyState(defaultState) {
		if (localStorage.getItem(legacyStorageKey) !== "1") {
			return defaultState;
		}

		const nextState = {
			...defaultState,
			config: { ...defaultState.config },
		};

		try {
			const rawSize = localStorage.getItem("configSize");
			const parsedSize = typeof rawSize === "string" ? JSON.parse(rawSize) : null;
			const sizeValue = String(parseInt(parsedSize, 10));
			if (shellSizeValues.has(sizeValue)) {
				nextState.config.size = sizeValue;
			}
		} catch (error) {
			localStorage.removeItem("configSize");
		}

		return nextState;
	}

	function readStoredState(defaultState) {
		const serializedData = localStorage.getItem(appConfig.storageKey);
		if (!serializedData) {
			return readLegacyState(defaultState);
		}

		try {
			const parsedState = JSON.parse(serializedData);
			if (!isObject(parsedState) || !isObject(parsedState.data)) {
				throw new Error("存储结构无效");
			}

			if (parsedState.schemaVersion === appConfig.storageVersion) {
				return {
					...defaultState,
					config: normalizeConfig(parsedState.data.config, defaultState.config),
					background: normalizeBackground(parsedState.data.background, defaultState.background),
				};
			}

			if (parsedState.schemaVersion === "2.1" || parsedState.schemaVersion === "2.0") {
				return {
					...defaultState,
					config: normalizeLegacyWordShellConfig(parsedState.data.config, defaultState.config),
					background: normalizeBackground(parsedState.data.background, defaultState.background, true),
				};
			}

			if (parsedState.schemaVersion === "1.2" || parsedState.schemaVersion === "1.1") {
				return {
					...defaultState,
					config: normalizeLegacyWordShellConfig(parsedState.data, defaultState.config),
					background: { ...defaultState.background },
				};
			}
		} catch (error) {
			localStorage.removeItem(appConfig.storageKey);
		}

		return readLegacyState(defaultState);
	}

	function persistState(state) {
		localStorage.setItem(
			appConfig.storageKey,
			JSON.stringify({
				schemaVersion: appConfig.storageVersion,
				data: {
					config: state.config,
					background: state.background,
				},
			})
		);
	}

	function createStore(defaultState, shouldLoad) {
		const initialState = shouldLoad ? readStoredState(defaultState) : defaultState;
		return {
			_listeners: new Set(),
			state: initialState,
			setState(nextState) {
				const prevState = this.state;
				this.state = {
					...this.state,
					...nextState,
				};
				this._listeners.forEach((listener) => listener(this.state, prevState));
				persistState(this.state);
			},
			subscribe(listener) {
				this._listeners.add(listener);
				return () => this._listeners.delete(listener);
			},
		};
	}

	global.FireworksAppStore = Object.freeze({
		createDefaultState,
		createStore,
		normalizeBackground,
		normalizeConfig,
	});
})(window);
