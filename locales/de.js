"use strict";

// Deutsche Sprachressourcen
(function registerLocale(global) {
	global.__FIREWORKS_LOCALES__ = global.__FIREWORKS_LOCALES__ || {};
	global.__FIREWORKS_LOCALES__.de = {
		common: {
			app: {
				title: "Feuerwerk-Simulator",
			},
			loading: {
				header: "Lädt",
				status: "Feuerwerk wird vorbereitet",
				ignite: "Zündschnur wird angezündet",
			},
			controls: {
				pause: "Pause oder Fortsetzen",
				sound: "Ton umschalten",
				language: "Sprache wechseln",
				settings: "Einstellungen öffnen",
				closeSettings: "Einstellungen schließen",
				close: "Schließen",
			},
			menu: {
				title: "Einstellungen",
				shellType: "Feuerwerksart",
				shellSize: "Feuerwerksgröße",
				launchAngle: "Abschusswinkel",
				quality: "Qualität",
				skyLighting: "Himmel beleuchten",
				scaleFactor: "Zoom",
				background: "Eigener Hintergrund",
				backgroundPlaceholder: "Bild-URL oder linear-gradient(...)",
				backgroundApply: "Anwenden",
				backgroundClear: "Löschen",
				sfx: "Feuerwerkssound",
				sfxVolumeAria: "Lautstärke des Feuerwerkssounds",
				music: "Hintergrundmusik",
				musicVolumeAria: "Lautstärke der Hintergrundmusik",
				wordShell: "Wort-Feuerwerk",
				wordTextPlaceholder: "Mehrere mit # trennen",
				autoLaunch: "Automatisch starten",
				finaleMode: "Mehr Feuerwerk gleichzeitig",
				hideControls: "Bedienelemente ausblenden",
				fullscreen: "Vollbild",
				longExposure: "Funken behalten",
				snow: "Schneeeffekt",
				snowAria: "Schneemenge",
			},
			language: {
				title: "Sprache",
			},
			option: {
				quality: {
					low: "Niedrig",
					normal: "Normal",
					high: "Hoch",
				},
				sky: {
					none: "Aus",
					dim: "Gedimmt",
					normal: "Normal",
				},
				music: {
					off: "Aus",
					single: "Einzeln",
					sequential: "Der Reihe nach",
					random: "Zufällig",
				},
				shell: {
					Random: "Zufällig",
					Crackle: "Knacken",
					Crossette: "Crossette",
					Crysanthemum: "Chrysantheme",
					"Falling Leaves": "Fallende Blätter",
					Floral: "Floral",
					Ghost: "Geist",
					"Horse Tail": "Pferdeschwanz",
					Palm: "Palme",
					Ring: "Ring",
					Meteor: "Meteor",
					Strobe: "Stroboskop",
					Willow: "Weide",
				},
			},
			background: {
				unset: "Kein eigener Hintergrund festgelegt",
				loading: "Hintergrund wird geladen",
				applied: "Eigener Hintergrund angewendet",
				failed: "Hintergrund konnte nicht geladen werden, bitte Adresse oder Stil prüfen",
				usingUser: "Web-Hintergrund wird verwendet",
				invalidUserNoDefault: "Web-Hintergrund ist ungültig, kein Standard-Hintergrund festgelegt",
				invalidUserFallback: "Web-Hintergrund ist ungültig, auf den Code-Standard zurückgesetzt",
				invalidBoth: "Web-Hintergrund und Code-Standard sind beide ungültig",
				usingDefault: "Code-Standard-Hintergrund wird verwendet",
				invalidDefault: "Code-Standard-Hintergrund ist ungültig, es wird nichts angezeigt",
			},
		},
		help: {
			shellType: {
				header: "Feuerwerksart",
				body: "Die Art des Feuerwerks, das du startest. Wähle „Zufällig“, um den ursprünglichen Rhythmus der Komposition beizubehalten.",
			},
			shellSize: {
				header: "Feuerwerksgröße",
				body: "Je größer das Feuerwerk, desto weiter die Explosion und desto höher die Belastung für dein Gerät.",
			},
			launchAngle: {
				header: "Abschusswinkel",
				body: "Der zufällige Neigungsbereich beim Start. Größere Werte neigen stärker zur Seite; 0 startet senkrecht nach oben.",
			},
			quality: {
				header: "Qualität",
				body: "Höhere Qualität bedeutet mehr Partikel. Verringere sie, wenn dein Gerät an seine Grenzen kommt.",
			},
			skyLighting: {
				header: "Himmel beleuchten",
				body: "Steuert, wie stark Explosionen den Hintergrund aufhellen.",
			},
			scaleFactor: {
				header: "Zoom",
				body: "Passt die Betrachtungsdistanz an. Kleinere Werte zeigen das Feuerwerk vollständiger.",
			},
			wordShell: {
				header: "Wort-Feuerwerk",
				body: "Standardmäßig aus. Wenn aktiviert, wird das Wort-Feuerwerk zuverlässig ausgelöst, statt vom Zufall abzuhängen.",
			},
			autoLaunch: {
				header: "Automatisch starten",
				body: "Wenn an, werden laufend Feuerwerke gestartet. Wenn aus, starte per Klick auf den Bildschirm.",
			},
			finaleMode: {
				header: "Mehr Feuerwerk gleichzeitig",
				body: "Wenn an, wird die Frequenz während der automatischen Phase erhöht.",
			},
			hideControls: {
				header: "Bedienelemente ausblenden",
				body: "Blendet die oberen Schaltflächen aus für eine sauberere Ansicht.",
			},
			fullscreen: {
				header: "Vollbild",
				body: "Wechselt in den Vollbildmodus des Browsers.",
			},
			longExposure: {
				header: "Funken behalten",
				body: "Behält längere Schweifspuren bei.",
			},
			background: {
				header: "Eigener Hintergrund",
				body: "Gib eine Bild-URL ein oder einen Hintergrundstil wie `url(...)` oder `linear-gradient(...)`. Der Web-Hintergrund hat Vorrang vor dem Code-Standard.",
			},
			music: {
				header: "Hintergrundmusik",
				body: "Die erste Option legt den Wiedergabemodus fest: Aus spielt nichts, Einzeln wiederholt den gewählten Titel, Der Reihe nach spielt in Listenreihenfolge, Zufällig wählt zufällig den nächsten Titel. Die zweite Option wählt den Titel. Der Schieberegler darunter regelt die Musiklautstärke separat.",
			},
			sfx: {
				header: "Feuerwerkssound",
				body: "Regelt die Lautstärke von Start- und Explosionsgeräuschen. Die Sound-Schaltfläche oben ist der Hauptschalter; wenn sie aus ist, werden Feuerwerkssound und Hintergrundmusik stummgeschaltet.",
			},
			snow: {
				header: "Schneeeffekt",
				body: "Regelt die Schneemenge. Der Standardwert 0 schaltet ihn aus; nach rechts ziehen für mehr Schnee. Mehr Schnee kostet mehr Leistung, verringere ihn, wenn dein Gerät an seine Grenzen kommt.",
			},
		},
	};
})(window);
