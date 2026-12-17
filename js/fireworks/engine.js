/*
Copyright © 2026 - 2027 MoYu. All rights reserved.
本项目采用 Apache-2.0 许可证
简而言之，你可以自由使用、修改和分享本项目的代码，但前提是在其衍生作品中必须保留原始许可证和版权信息，并且必须以相同的许可证发布所有修改过的代码。
*/

"use strict";

function setLoadingStatus(status) {
	document.querySelector(".loading-init__status").textContent = status;
}

function applyStaticText() {
	if (appNodes.copyrightYear) {
		appNodes.copyrightYear.textContent = String(new Date().getFullYear());
	}
}

function populateAppControls() {
	populateControls(appNodes, shellNames, {
		shellSizeOptions: ['3"', '4"', '6"', '8"', '12"', '16"'].map((label, index) => ({
			value: String(index),
			label,
		})),
		launchAngleOptions: appConfig.launchAngleOptions.map((value) => ({
			value: String(value),
			label: `${value}°`,
		})),
		qualityOptions: [
			{ label: FireworksI18n.t("common.option.quality.low"), value: QUALITY_LOW },
			{ label: FireworksI18n.t("common.option.quality.normal"), value: QUALITY_NORMAL },
			{ label: FireworksI18n.t("common.option.quality.high"), value: QUALITY_HIGH },
		],
		skyLightingOptions: [
			{ label: FireworksI18n.t("common.option.sky.none"), value: SKY_LIGHT_NONE },
			{ label: FireworksI18n.t("common.option.sky.dim"), value: SKY_LIGHT_DIM },
			{ label: FireworksI18n.t("common.option.sky.normal"), value: SKY_LIGHT_NORMAL },
		],
		scaleFactorOptions: appConfig.scaleFactorOptions.map((value) => ({
			value: value.toFixed(2),
			label: `${value * 100}%`,
		})),
		musicModeOptions: appConfig.musicModeOptions.map((option) => ({
			value: option.value,
			label: FireworksI18n.t(`common.option.music.${option.value}`),
		})),
		musicTrackOptions: appConfig.musicTracks.map((fileName) => ({
			value: fileName,
			label: fileName.replace(/\.[^.]+$/, ""),
		})),
		languageOptions: appConfig.languages.map((language) => ({ code: language.code, label: language.label })),
	});
}

function applyLocale(locale) {
	FireworksI18n.setLocale(locale);
	populateAppControls();
	renderApp(store.state, appNodes);
}

function init() {
	const loadingNode = document.querySelector(".loading-init");
	if (loadingNode) {
		loadingNode.remove();
	}

	appNodes.stageContainer.classList.remove("remove");
	populateAppControls();

	if (!shellTypes[store.state.config.shell]) {
		store.setState({
			config: {
				...store.state.config,
				shell: "Random",
			},
		});
	}

	togglePause(false);
	renderApp(store.state, appNodes);
	configDidUpdate();
	applyResolvedBackground();
	syncMusicSettings();
}

function attachRuntimeBindings() {
	store.subscribe((state) => renderApp(state, appNodes));
	store.subscribe(handleStateChange);
	store.subscribe(() => syncMusicSettings());

	musicManager.onTrackChange = (track) => {
		appNodes.musicTrack.value = track;
		// 自动切歌（顺序/随机）时同步写回 store，保持配置与正在播放的曲目一致，
		// 避免后续任意 state 变化时用旧曲目覆盖当前播放。
		if (store.state.config.musicTrack !== track) {
			store.setState({
				config: { ...store.state.config, musicTrack: track },
			});
		}
	};

	const unlockMusic = () => {
		musicManager.unlock();
		window.removeEventListener("pointerdown", unlockMusic);
		window.removeEventListener("keydown", unlockMusic);
	};
	window.addEventListener("pointerdown", unlockMusic);
	window.addEventListener("keydown", unlockMusic);

	bindAppControls({
		nodes: appNodes,
		onConfigChange: updateConfig,
		onScaleFactorChange: handleResize,
		onToggleFullscreen: toggleFullscreen,
		onBackgroundApply: handleBackgroundApply,
		onBackgroundClear: handleBackgroundClear,
		onHelpOpen(helpTopic) {
			store.setState({ openHelpTopic: helpTopic });
		},
		onHelpClose() {
			store.setState({ openHelpTopic: null });
		},
		onLanguageMenuClose() {
			store.setState({ languageMenuOpen: false });
		},
		onLanguageSelect(language) {
			store.setState({
				config: { ...store.state.config, language },
				languageMenuOpen: false,
			});
			applyLocale(language);
		},
	});

	mainStage.addEventListener("pointerstart", handlePointerStart);
	mainStage.addEventListener("pointerend", handlePointerEnd);
	mainStage.addEventListener("pointermove", handlePointerMove);
	mainStage.addEventListener("ticker", update);

	window.addEventListener("keydown", handleKeydown);
	window.addEventListener("resize", handleResize);

	if (!fullscreenEnabled()) {
		appNodes.fullscreenFormOption.classList.add("remove");
	}

	backgroundManager.setStatus("common.background.unset", "idle");
	handleResize();
}

FireworksI18n.init(store.state.config.language);

applyStaticText();
attachRuntimeBindings();

if (IS_HEADER) {
	init();
} else {
	setLoadingStatus(FireworksI18n.t("common.loading.ignite"));
	setTimeout(() => {
		Promise.all([soundManager.preload()])
			.then(() => {
				init();
			})
			.catch(() => {
				init();
			});
	}, 0);
}
