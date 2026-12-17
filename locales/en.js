"use strict";

// English locale resources
(function registerLocale(global) {
	global.__FIREWORKS_LOCALES__ = global.__FIREWORKS_LOCALES__ || {};
	global.__FIREWORKS_LOCALES__.en = {
		common: {
			app: {
				title: "Fireworks Simulator",
			},
			loading: {
				header: "Loading",
				status: "Assembling fireworks",
				ignite: "Lighting the fuse",
			},
			controls: {
				pause: "Pause or resume",
				sound: "Toggle sound",
				language: "Switch language",
				settings: "Open settings",
				closeSettings: "Close settings",
				close: "Close",
			},
			menu: {
				title: "Settings",
				shellType: "Shell type",
				shellSize: "Shell size",
				launchAngle: "Launch angle",
				quality: "Quality",
				skyLighting: "Sky lighting",
				scaleFactor: "Zoom",
				background: "Custom background",
				backgroundPlaceholder: "Image URL, or linear-gradient(...)",
				backgroundApply: "Apply",
				backgroundClear: "Clear",
				sfx: "Firework sound",
				sfxVolumeAria: "Firework sound volume",
				music: "Background music",
				musicVolumeAria: "Background music volume",
				wordShell: "Word firework",
				wordTextPlaceholder: "Separate multiple words with #",
				autoLaunch: "Auto launch",
				finaleMode: "Launch more fireworks at once",
				hideControls: "Hide controls",
				fullscreen: "Fullscreen",
				longExposure: "Keep firework sparks",
				snow: "Snow effect",
				snowAria: "Snow amount",
			},
			language: {
				title: "Language",
			},
			option: {
				quality: {
					low: "Low",
					normal: "Normal",
					high: "High",
				},
				sky: {
					none: "Off",
					dim: "Dim",
					normal: "Normal",
				},
				music: {
					off: "Off",
					single: "Single",
					sequential: "Sequential",
					random: "Random",
				},
				shell: {
					Random: "Random",
					Crackle: "Crackle",
					Crossette: "Crossette",
					Crysanthemum: "Crysanthemum",
					"Falling Leaves": "Falling Leaves",
					Floral: "Floral",
					Ghost: "Ghost",
					"Horse Tail": "Horse Tail",
					Palm: "Palm",
					Ring: "Ring",
					Meteor: "Meteor",
					Strobe: "Strobe",
					Willow: "Willow",
				},
			},
			background: {
				unset: "No custom background set",
				loading: "Loading background",
				applied: "Custom background applied",
				failed: "Failed to load the background, check the address or style",
				usingUser: "Using web background",
				invalidUserNoDefault: "Web background is invalid, no default background set",
				invalidUserFallback: "Web background is invalid, reverted to the code default background",
				invalidBoth: "Both the web background and the code default background are invalid",
				usingDefault: "Using the code default background",
				invalidDefault: "Code default background is invalid, nothing is displayed",
			},
		},
		help: {
			shellType: {
				header: "Shell type",
				body: "The type of firework to launch. Choose Random to keep the original rhythm of the composition.",
			},
			shellSize: {
				header: "Shell size",
				body: "The larger the firework, the wider it bursts, and the heavier the load on your device.",
			},
			launchAngle: {
				header: "Launch angle",
				body: "The random tilt range when launching. Larger values tilt more toward the sides; 0 launches straight up.",
			},
			quality: {
				header: "Quality",
				body: "Higher quality means more particles. Lower it if your device struggles.",
			},
			skyLighting: {
				header: "Sky lighting",
				body: "Controls how strongly explosions light up the background.",
			},
			scaleFactor: {
				header: "Zoom",
				body: "Adjusts the viewing distance. Smaller values show the whole firework.",
			},
			wordShell: {
				header: "Word firework",
				body: "Off by default. When enabled, word fireworks trigger reliably instead of relying on random chance.",
			},
			autoLaunch: {
				header: "Auto launch",
				body: "When on, fireworks launch continuously. When off, tap the screen to launch.",
			},
			finaleMode: {
				header: "Launch more fireworks at once",
				body: "When on, adds extra bursts during the auto launch phase.",
			},
			hideControls: {
				header: "Hide controls",
				body: "Hides the top buttons for a cleaner viewing experience.",
			},
			fullscreen: {
				header: "Fullscreen",
				body: "Toggles browser fullscreen mode.",
			},
			longExposure: {
				header: "Keep firework sparks",
				body: "Keeps longer trailing traces.",
			},
			background: {
				header: "Custom background",
				body: "Enter an image URL, or a background style such as `url(...)` or `linear-gradient(...)`. The web background takes priority over the code default.",
			},
			music: {
				header: "Background music",
				body: "The first option sets the playback mode: Off does not play, Single loops the selected track, Sequential plays in list order, and Random picks a random next track. The second option selects the track. The slider below adjusts the music volume separately.",
			},
			sfx: {
				header: "Firework sound",
				body: "Adjusts the volume of launch and explosion sounds. The sound button at the top is the master switch; turning it off mutes both firework sounds and background music.",
			},
			snow: {
				header: "Snow effect",
				body: "Adjusts the amount of snow. The default 0 turns it off; drag to the right for more snow. More snow costs more performance, so lower it if your device struggles.",
			},
		},
	};
})(window);
