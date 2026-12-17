"use strict";

(function initFireworksAppUI(global) {
	const appConfig = global.FireworksAppConfig;
	const i18n = global.FireworksI18n;

	function queryNodes() {
		return Object.keys(appConfig.selectors).reduce((nodes, key) => {
			const node = document.querySelector(appConfig.selectors[key]);
			if (!node) {
				throw new Error(`未找到界面节点: ${appConfig.selectors[key]}`);
			}

			nodes[key] = node;
			return nodes;
		}, {});
	}

	function createOptionMarkup(options) {
		return options.map((option) => `<option value="${option.value}">${option.label}</option>`).join("");
	}

	function populateControls(nodes, shellNames, options) {
		nodes.shellType.innerHTML = createOptionMarkup(
			shellNames.map((name) => ({ value: name, label: i18n.t(`common.option.shell.${name}`) }))
		);
		nodes.shellSize.innerHTML = createOptionMarkup(options.shellSizeOptions);
		nodes.launchAngle.innerHTML = createOptionMarkup(options.launchAngleOptions);
		nodes.quality.innerHTML = createOptionMarkup(options.qualityOptions);
		nodes.skyLighting.innerHTML = createOptionMarkup(options.skyLightingOptions);
		nodes.scaleFactor.innerHTML = createOptionMarkup(options.scaleFactorOptions);
		nodes.musicMode.innerHTML = createOptionMarkup(options.musicModeOptions);
		nodes.musicTrack.innerHTML = createOptionMarkup(options.musicTrackOptions);
		nodes.languageList.innerHTML = options.languageOptions
			.map(
				(language) =>
					`<button type="button" class="language-option" data-language="${language.code}">${language.label}</button>`
			)
			.join("");
	}

	function readConfigFromDom(nodes) {
		return {
			quality: nodes.quality.value,
			shell: nodes.shellType.value,
			size: nodes.shellSize.value,
			launchAngle: nodes.launchAngle.value,
			wordShell: nodes.wordShell.checked,
			wordText: nodes.wordTextInput.value,
			autoLaunch: nodes.autoLaunch.checked,
			finale: nodes.finaleMode.checked,
			skyLighting: nodes.skyLighting.value,
			hideControls: nodes.hideControls.checked,
			longExposure: nodes.longExposure.checked,
			scaleFactor: Number.parseFloat(nodes.scaleFactor.value),
			musicMode: nodes.musicMode.value,
			musicTrack: nodes.musicTrack.value,
			musicVolume: Number.parseFloat(nodes.musicVolume.value) / 100,
			sfxVolume: Number.parseFloat(nodes.sfxVolume.value) / 100,
			snowLevel: Number.parseFloat(nodes.snowLevel.value) / 100,
		};
	}

	function renderApp(state, nodes) {
		const pauseBtnIcon = `#icon-${state.paused ? "play" : "pause"}`;
		const soundBtnIcon = `#icon-sound-${state.soundEnabled ? "on" : "off"}`;

		nodes.pauseBtnSVG.setAttribute("href", pauseBtnIcon);
		nodes.pauseBtnSVG.setAttribute("xlink:href", pauseBtnIcon);
		nodes.soundBtnSVG.setAttribute("href", soundBtnIcon);
		nodes.soundBtnSVG.setAttribute("xlink:href", soundBtnIcon);

		nodes.controls.classList.toggle("hide", state.menuOpen || state.config.hideControls);
		nodes.canvasContainer.classList.toggle("blur", state.menuOpen);
		nodes.menu.classList.toggle("hide", !state.menuOpen);
		nodes.finaleModeFormOption.style.opacity = state.config.autoLaunch ? 1 : 0.32;

		nodes.quality.value = state.config.quality;
		nodes.shellType.value = state.config.shell;
		nodes.shellSize.value = state.config.size;
		nodes.launchAngle.value = state.config.launchAngle;
		nodes.wordShell.checked = state.config.wordShell;
		if (nodes.wordTextInput.value !== state.config.wordText) {
			nodes.wordTextInput.value = state.config.wordText;
		}
		nodes.autoLaunch.checked = state.config.autoLaunch;
		nodes.finaleMode.checked = state.config.finale;
		nodes.skyLighting.value = state.config.skyLighting;
		nodes.hideControls.checked = state.config.hideControls;
		nodes.fullscreen.checked = state.fullscreen;
		nodes.longExposure.checked = state.config.longExposure;
		nodes.scaleFactor.value = state.config.scaleFactor.toFixed(2);
		nodes.musicMode.value = state.config.musicMode;
		nodes.musicTrack.value = state.config.musicTrack;
		nodes.musicVolume.value = String(Math.round(state.config.musicVolume * 100));
		nodes.sfxVolume.value = String(Math.round(state.config.sfxVolume * 100));
		nodes.snowLevel.value = String(Math.round(state.config.snowLevel * 100));
		nodes.backgroundInput.value = state.background.configured ? state.background.value : "";

		nodes.menuInnerWrap.style.opacity = state.openHelpTopic ? 0.12 : 1;
		nodes.helpModal.classList.toggle("active", Boolean(state.openHelpTopic));
		if (state.openHelpTopic) {
			nodes.helpModalHeader.textContent = i18n.t(`help.${state.openHelpTopic}.header`);
			nodes.helpModalBody.textContent = i18n.t(`help.${state.openHelpTopic}.body`);
		}

		nodes.languageModal.classList.toggle("active", Boolean(state.languageMenuOpen));
		Array.from(nodes.languageList.children).forEach((option) => {
			option.classList.toggle("active", option.dataset.language === i18n.getLocale());
		});
	}

	function setBackgroundStatus(nodes, key, state) {
		nodes.backgroundStatus.setAttribute("data-i18n", key);
		nodes.backgroundStatus.textContent = i18n.t(key);
		nodes.backgroundStatus.dataset.state = state;
	}

	function bindAppControls(options) {
		const nodes = options.nodes;

		const syncConfig = () => options.onConfigChange(readConfigFromDom(nodes));

		["quality", "shellType", "shellSize", "launchAngle", "skyLighting", "musicMode", "musicTrack"].forEach((key) => {
			nodes[key].addEventListener("change", syncConfig);
		});

		["wordShell", "autoLaunch", "finaleMode", "hideControls", "longExposure"].forEach((key) => {
			nodes[key].addEventListener("change", syncConfig);
		});

		nodes.wordTextInput.addEventListener("input", syncConfig);

		nodes.musicVolume.addEventListener("input", syncConfig);

		nodes.sfxVolume.addEventListener("input", syncConfig);

		nodes.snowLevel.addEventListener("input", syncConfig);

		nodes.scaleFactor.addEventListener("change", () => {
			syncConfig();
			options.onScaleFactorChange();
		});

		nodes.fullscreen.addEventListener("change", options.onToggleFullscreen);

		nodes.backgroundApplyBtn.addEventListener("click", () => {
			options.onBackgroundApply(nodes.backgroundInput.value);
		});

		nodes.backgroundClearBtn.addEventListener("click", options.onBackgroundClear);

		nodes.backgroundInput.addEventListener("keydown", (event) => {
			if (event.key === "Enter") {
				event.preventDefault();
				options.onBackgroundApply(nodes.backgroundInput.value);
			}
		});

		Object.keys(appConfig.helpNodeMap).forEach((nodeKey) => {
			nodes[nodeKey].addEventListener("click", () => {
				options.onHelpOpen(appConfig.helpNodeMap[nodeKey]);
			});
		});

		nodes.helpModalCloseBtn.addEventListener("click", options.onHelpClose);
		nodes.helpModalOverlay.addEventListener("click", options.onHelpClose);

		nodes.languageModalCloseBtn.addEventListener("click", options.onLanguageMenuClose);
		nodes.languageModalOverlay.addEventListener("click", options.onLanguageMenuClose);

		nodes.languageList.addEventListener("click", (event) => {
			const option = event.target.closest(".language-option");
			if (!option) {
				return;
			}

			options.onLanguageSelect(option.dataset.language);
		});
	}

	global.FireworksAppUI = Object.freeze({
		queryNodes,
		populateControls,
		readConfigFromDom,
		renderApp,
		setBackgroundStatus,
		bindAppControls,
	});
})(window);
