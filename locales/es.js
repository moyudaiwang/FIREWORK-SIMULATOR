"use strict";

// Recursos de idioma: español
(function registerLocale(global) {
	global.__FIREWORKS_LOCALES__ = global.__FIREWORKS_LOCALES__ || {};
	global.__FIREWORKS_LOCALES__.es = {
		common: {
			app: {
				title: "Simulador de fuegos artificiales",
			},
			loading: {
				header: "Cargando",
				status: "Preparando los fuegos artificiales",
				ignite: "Encendiendo la mecha",
			},
			controls: {
				pause: "Pausar o reanudar",
				sound: "Alternar sonido",
				language: "Cambiar idioma",
				settings: "Abrir ajustes",
				closeSettings: "Cerrar ajustes",
				close: "Cerrar",
			},
			menu: {
				title: "Ajustes",
				shellType: "Tipo de fuego artificial",
				shellSize: "Tamaño",
				launchAngle: "Ángulo de lanzamiento",
				quality: "Calidad",
				skyLighting: "Iluminar el cielo",
				scaleFactor: "Zoom",
				background: "Fondo personalizado",
				backgroundPlaceholder: "URL de imagen, o linear-gradient(...)",
				backgroundApply: "Aplicar",
				backgroundClear: "Borrar",
				sfx: "Sonido de fuegos artificiales",
				sfxVolumeAria: "Volumen del sonido de fuegos artificiales",
				music: "Música de fondo",
				musicVolumeAria: "Volumen de la música de fondo",
				wordShell: "Fuego artificial con texto",
				wordTextPlaceholder: "Separa varios con #",
				autoLaunch: "Lanzamiento automático",
				finaleMode: "Lanzar más fuegos artificiales a la vez",
				hideControls: "Ocultar controles",
				fullscreen: "Pantalla completa",
				longExposure: "Conservar las chispas",
				snow: "Efecto de nieve",
				snowAria: "Cantidad de nieve",
			},
			language: {
				title: "Idioma",
			},
			option: {
				quality: {
					low: "Baja",
					normal: "Normal",
					high: "Alta",
				},
				sky: {
					none: "Apagado",
					dim: "Tenue",
					normal: "Normal",
				},
				music: {
					off: "Desactivado",
					single: "Una pista",
					sequential: "En orden",
					random: "Aleatorio",
				},
				shell: {
					Random: "Aleatorio",
					Crackle: "Crepitar",
					Crossette: "Cruz",
					Crysanthemum: "Crisantemo",
					"Falling Leaves": "Hojas cayendo",
					Floral: "Floral",
					Ghost: "Fantasma",
					"Horse Tail": "Cola de caballo",
					Palm: "Palmera",
					Ring: "Anillo",
					Meteor: "Meteoro",
					Strobe: "Estroboscópico",
					Willow: "Sauce",
				},
			},
			background: {
				unset: "No hay fondo personalizado",
				loading: "Cargando el fondo",
				applied: "Fondo personalizado aplicado",
				failed: "No se pudo cargar el fondo, revisa la dirección o el estilo",
				usingUser: "Usando el fondo web",
				invalidUserNoDefault: "El fondo web no es válido, no hay fondo predeterminado definido",
				invalidUserFallback: "El fondo web no es válido, se volvió al fondo predeterminado del código",
				invalidBoth: "Tanto el fondo web como el predeterminado del código no son válidos",
				usingDefault: "Usando el fondo predeterminado del código",
				invalidDefault: "El fondo predeterminado del código no es válido, no se muestra nada",
			},
		},
		help: {
			shellType: {
				header: "Tipo de fuego artificial",
				body: "El tipo de fuego artificial que lanzas. Elige Aleatorio para mantener el ritmo original de la composición.",
			},
			shellSize: {
				header: "Tamaño",
				body: "Cuanto más grande es el fuego artificial, mayor es la explosión y más carga tu dispositivo.",
			},
			launchAngle: {
				header: "Ángulo de lanzamiento",
				body: "El rango de inclinación aleatoria al lanzar. Valores mayores inclinan más hacia los lados; 0 lanza en vertical.",
			},
			quality: {
				header: "Calidad",
				body: "A mayor calidad, más partículas. Bájala si tu dispositivo va justo.",
			},
			skyLighting: {
				header: "Iluminar el cielo",
				body: "Controla con qué intensidad las explosiones iluminan el fondo.",
			},
			scaleFactor: {
				header: "Zoom",
				body: "Ajusta la distancia de visión. Valores menores muestran el fuego artificial más completo.",
			},
			wordShell: {
				header: "Fuego artificial con texto",
				body: "Desactivado por defecto. Al activarlo, el fuego artificial de texto se lanza de forma fiable en lugar de depender del azar.",
			},
			autoLaunch: {
				header: "Lanzamiento automático",
				body: "Si está activado, se lanzan fuegos artificiales continuamente. Si no, toca la pantalla para lanzar.",
			},
			finaleMode: {
				header: "Lanzar más fuegos artificiales a la vez",
				body: "Si está activado, aumenta la frecuencia durante la fase de lanzamiento automático.",
			},
			hideControls: {
				header: "Ocultar controles",
				body: "Oculta los botones superiores para una vista más limpia.",
			},
			fullscreen: {
				header: "Pantalla completa",
				body: "Alterna el modo de pantalla completa del navegador.",
			},
			longExposure: {
				header: "Conservar las chispas",
				body: "Conserva estelas más largas.",
			},
			background: {
				header: "Fondo personalizado",
				body: "Introduce una URL de imagen o un estilo de fondo como `url(...)` o `linear-gradient(...)`. El fondo web tiene prioridad sobre el predeterminado del código.",
			},
			music: {
				header: "Música de fondo",
				body: "La primera opción define el modo de reproducción: Desactivado no reproduce, Una pista repite la pista seleccionada, En orden reproduce según la lista y Aleatorio elige la siguiente al azar. La segunda opción selecciona la pista. El control inferior ajusta el volumen de la música por separado.",
			},
			sfx: {
				header: "Sonido de fuegos artificiales",
				body: "Ajusta el volumen de los sonidos de lanzamiento y explosión. El botón de sonido de arriba es el interruptor general; si se apaga, se silencian tanto los fuegos artificiales como la música de fondo.",
			},
			snow: {
				header: "Efecto de nieve",
				body: "Ajusta la cantidad de nieve. El valor predeterminado 0 lo desactiva; arrastra a la derecha para más nieve. Más nieve consume más rendimiento, redúcela si tu dispositivo va justo.",
			},
		},
	};
})(window);
