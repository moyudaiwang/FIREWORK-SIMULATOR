"use strict";

// Ressources de langue : français
(function registerLocale(global) {
	global.__FIREWORKS_LOCALES__ = global.__FIREWORKS_LOCALES__ || {};
	global.__FIREWORKS_LOCALES__.fr = {
		common: {
			app: {
				title: "Simulateur de feux d'artifice",
			},
			loading: {
				header: "Chargement",
				status: "Assemblage des feux d'artifice",
				ignite: "Allumage de la mèche",
			},
			controls: {
				pause: "Pause ou reprise",
				sound: "Activer/désactiver le son",
				language: "Changer de langue",
				settings: "Ouvrir les réglages",
				closeSettings: "Fermer les réglages",
				close: "Fermer",
			},
			menu: {
				title: "Réglages",
				shellType: "Type de feu",
				shellSize: "Taille du feu",
				launchAngle: "Angle de tir",
				quality: "Qualité",
				skyLighting: "Éclairage du ciel",
				scaleFactor: "Zoom",
				background: "Arrière-plan personnalisé",
				backgroundPlaceholder: "URL de l'image, ou linear-gradient(...)",
				backgroundApply: "Appliquer",
				backgroundClear: "Effacer",
				sfx: "Son des feux d'artifice",
				sfxVolumeAria: "Volume du son des feux d'artifice",
				music: "Musique de fond",
				musicVolumeAria: "Volume de la musique de fond",
				wordShell: "Feu d'artifice textuel",
				wordTextPlaceholder: "Séparez plusieurs mots par #",
				autoLaunch: "Tir automatique",
				finaleMode: "Tirer plus de feux à la fois",
				hideControls: "Masquer les commandes",
				fullscreen: "Plein écran",
				longExposure: "Conserver les étincelles",
				snow: "Effet de neige",
				snowAria: "Quantité de neige",
			},
			language: {
				title: "Langue",
			},
			option: {
				quality: {
					low: "Faible",
					normal: "Normale",
					high: "Élevée",
				},
				sky: {
					none: "Non",
					dim: "Faible",
					normal: "Normale",
				},
				music: {
					off: "Désactivé",
					single: "Un seul",
					sequential: "Séquentiel",
					random: "Aléatoire",
				},
				shell: {
					Random: "Aléatoire",
					Crackle: "Crépitement",
					Crossette: "Croisette",
					Crysanthemum: "Chrysanthème",
					"Falling Leaves": "Feuilles mortes",
					Floral: "Floral",
					Ghost: "Fantôme",
					"Horse Tail": "Queue de cheval",
					Palm: "Palmier",
					Ring: "Anneau",
					Meteor: "Météore",
					Strobe: "Stroboscope",
					Willow: "Saule",
				},
			},
			background: {
				unset: "Aucun arrière-plan personnalisé",
				loading: "Chargement de l'arrière-plan",
				applied: "Arrière-plan personnalisé appliqué",
				failed: "Échec du chargement de l'arrière-plan, vérifiez l'adresse ou le style",
				usingUser: "Arrière-plan web utilisé",
				invalidUserNoDefault: "Arrière-plan web invalide, aucun arrière-plan par défaut",
				invalidUserFallback: "Arrière-plan web invalide, retour à l'arrière-plan par défaut du code",
				invalidBoth: "L'arrière-plan web et celui par défaut du code sont tous les deux invalides",
				usingDefault: "Arrière-plan par défaut du code utilisé",
				invalidDefault: "Arrière-plan par défaut du code invalide, rien n'est affiché",
			},
		},
		help: {
			shellType: {
				header: "Type de feu",
				body: "Le type de feu d'artifice à tirer. Choisissez Aléatoire pour conserver le rythme d'origine de la composition.",
			},
			shellSize: {
				header: "Taille du feu",
				body: "Plus le feu est grand, plus l'explosion est large, et plus la charge sur l'appareil est élevée.",
			},
			launchAngle: {
				header: "Angle de tir",
				body: "Plage d'inclinaison aléatoire au lancement. Plus la valeur est grande, plus le feu s'incline sur les côtés ; 0 tire à la verticale.",
			},
			quality: {
				header: "Qualité",
				body: "Une qualité plus élevée génère plus de particules. Réduisez-la si l'appareil peine.",
			},
			skyLighting: {
				header: "Éclairage du ciel",
				body: "Contrôle l'intensité avec laquelle les explosions éclairent l'arrière-plan.",
			},
			scaleFactor: {
				header: "Zoom",
				body: "Ajuste la distance d'observation. Plus la valeur est petite, plus le feu est visible en entier.",
			},
			wordShell: {
				header: "Feu d'artifice textuel",
				body: "Désactivé par défaut. Une fois activé, les feux textuels se déclenchent de façon fiable au lieu de dépendre du hasard.",
			},
			autoLaunch: {
				header: "Tir automatique",
				body: "Une fois activé, les feux se lancent en continu. Sinon, touchez l'écran pour tirer.",
			},
			finaleMode: {
				header: "Tirer plus de feux à la fois",
				body: "Une fois activé, ajoute des salves supplémentaires pendant le tir automatique.",
			},
			hideControls: {
				header: "Masquer les commandes",
				body: "Masque les boutons du haut pour une vue plus épurée.",
			},
			fullscreen: {
				header: "Plein écran",
				body: "Bascule le mode plein écran du navigateur.",
			},
			longExposure: {
				header: "Conserver les étincelles",
				body: "Conserve des traînées plus longues.",
			},
			background: {
				header: "Arrière-plan personnalisé",
				body: "Saisissez une URL d'image, ou un style tel que `url(...)` ou `linear-gradient(...)`. L'arrière-plan web est prioritaire sur celui du code.",
			},
			music: {
				header: "Musique de fond",
				body: "La première option définit le mode de lecture : Désactivé ne joue rien, Un seul répète la piste choisie, Séquentiel lit dans l'ordre de la liste, et Aléatoire change au hasard. La deuxième option choisit la piste. Le curseur ci-dessous règle le volume séparément.",
			},
			sfx: {
				header: "Son des feux d'artifice",
				body: "Règle le volume des sons de tir et d'explosion. Le bouton du haut est l'interrupteur principal ; désactivé, il coupe aussi la musique de fond.",
			},
			snow: {
				header: "Effet de neige",
				body: "Règle la quantité de neige. La valeur par défaut 0 la désactive ; glissez vers la droite pour en ajouter. Plus de neige sollicite l'appareil, réduisez-la si nécessaire.",
			},
		},
	};
})(window);
