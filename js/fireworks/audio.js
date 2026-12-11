/*
Copyright © 2026 - 2027 MoYu. All rights reserved.
本项目采用 Apache-2.0 许可证
简而言之，你可以自由使用、修改和分享本项目的代码，但前提是在其衍生作品中必须保留原始许可证和版权信息，并且必须以相同的许可证发布所有修改过的代码。
*/

"use strict";

// 按权重抽取下标：weights 与 fileNames 一一对应且同长度时生效，否则退回等概率
function pickWeightedIndex(count, weights) {
	if (!Array.isArray(weights) || weights.length !== count) {
		return (Math.random() * count) | 0;
	}

	let total = 0;
	for (let index = 0; index < count; index += 1) {
		total += Math.max(0, weights[index] || 0);
	}
	if (total <= 0) {
		return (Math.random() * count) | 0;
	}

	let threshold = Math.random() * total;
	for (let index = 0; index < count; index += 1) {
		threshold -= Math.max(0, weights[index] || 0);
		if (threshold < 0) {
			return index;
		}
	}

	return count - 1;
}

const soundManager = {
	baseURL: "./audio/",
	ctx: null,
	userInteracted: false,
	decodePromise: null,
	sources: {
		lift: {
			volume: 1,
			playbackRateMin: 0.85,
			playbackRateMax: 0.95,
			fileNames: ["lift1.mp3", "lift2.mp3", "lift3.mp3", "lift4.mp3"],
			// 与 fileNames 一一对应的抽取权重，lift4 相对更低
			weights: [1, 1, 1, 0.05],
		},
		burst: {
			volume: 1,
			playbackRateMin: 0.8,
			playbackRateMax: 0.9,
			fileNames: ["burst1.mp3", "burst2.mp3"],
		},
		burstSmall: {
			volume: 0.25,
			playbackRateMin: 0.8,
			playbackRateMax: 1,
			fileNames: ["burst-sm-1.mp3", "burst-sm-2.mp3", "burst-sm-3.mp3"],
		},
		crackle: {
			volume: 0.2,
			playbackRateMin: 1,
			playbackRateMax: 1,
			fileNames: ["crackle1.mp3"],
		},
		crackleSmall: {
			volume: 0.3,
			playbackRateMin: 1,
			playbackRateMax: 1,
			fileNames: ["crackle-sm-1.mp3"],
		},
	},
	registerInteraction() {
		if (this.userInteracted) {
			return;
		}

		this.userInteracted = true;
		this.ensureContext();
		this.resumeAll();
	},
	ensureContext() {
		if (!this.ctx) {
			this.ctx = new (window.AudioContext || window.webkitAudioContext)();
		}

		if (!this.decodePromise) {
			this.decodePromise = this.decodeBuffers();
		}

		return this.ctx;
	},
	preload() {
		const requests = [];

		const ensureSuccessfulResponse = (response) => {
			if (response.ok) {
				return response;
			}

			throw new Error(response.statusText);
		};

		Object.keys(this.sources).forEach((type) => {
			const source = this.sources[type];
			const sourceRequests = source.fileNames.map((fileName) =>
				fetch(this.baseURL + fileName)
					.then(ensureSuccessfulResponse)
					.then((response) => response.arrayBuffer())
			);

			Promise.all(sourceRequests).then((buffers) => {
				source.rawBuffers = buffers;
			});
			requests.push(...sourceRequests);
		});

		return Promise.all(requests);
	},
	decodeBuffers() {
		const context = this.ctx;
		const tasks = [];

		Object.keys(this.sources).forEach((type) => {
			const source = this.sources[type];
			const rawBuffers = source.rawBuffers || [];
			if (rawBuffers.length === 0) {
				source.buffers = [];
				return;
			}

			const decodeTasks = rawBuffers.map(
				(rawBuffer) =>
					new Promise((resolve, reject) => {
						context.decodeAudioData(rawBuffer.slice(0), resolve, reject);
					})
			);

			tasks.push(
				Promise.all(decodeTasks).then((buffers) => {
					source.buffers = buffers;
				})
			);
		});

		return Promise.all(tasks).catch(() => {
			Object.keys(this.sources).forEach((type) => {
				this.sources[type].buffers = this.sources[type].buffers || [];
			});
		});
	},
	pauseAll() {
		if (this.ctx) {
			this.ctx.suspend().catch(() => {});
		}
	},
	resumeAll() {
		if (!this.userInteracted) {
			return;
		}

		this.ensureContext();
		this.playSound("lift", 0);
		setTimeout(() => {
			if (this.ctx) {
				this.ctx.resume().catch(() => {});
			}
		}, 250);
	},
	_lastSmallBurstTime: 0,
	playSound(type, scale = 1) {
		scale = MyMath.clamp(scale, 0, 1);
		if (!canPlaySoundSelector() || simSpeed < 0.95 || !this.userInteracted) {
			return;
		}

		if (type === "burstSmall") {
			const now = Date.now();
			if (now - this._lastSmallBurstTime < 20) {
				return;
			}
			this._lastSmallBurstTime = now;
		}

		const source = this.sources[type];
		if (!source) {
			throw new Error(`不存在声音类型: ${type}`);
		}

		this.ensureContext();
		if (!source.buffers || source.buffers.length === 0) {
			return;
		}

		const initialVolume = source.volume * sfxVolumeSelector();
		const initialPlaybackRate = MyMath.random(source.playbackRateMin, source.playbackRateMax);
		const scaledVolume = initialVolume * scale;
		const scaledPlaybackRate = initialPlaybackRate * (2 - scale);
		const gainNode = this.ctx.createGain();
		gainNode.gain.value = scaledVolume;

		const buffer = source.buffers[pickWeightedIndex(source.buffers.length, source.weights)];
		const bufferSource = this.ctx.createBufferSource();
		bufferSource.playbackRate.value = scaledPlaybackRate;
		bufferSource.buffer = buffer;
		bufferSource.connect(gainNode);
		gainNode.connect(this.ctx.destination);
		bufferSource.start(0);
	},
};

const musicManager = {
	baseURL: "./music/",
	audio: null,
	mode: "off",
	track: "",
	volume: 0.5,
	enabled: true,
	unlocked: false,
	_loadedTrack: null,
	onTrackChange: null,
	ensureAudio() {
		if (!this.audio) {
			const audio = new Audio();
			audio.preload = "auto";
			audio.addEventListener("ended", () => this.handleEnded());
			this.audio = audio;
		}

		return this.audio;
	},
	update(settings) {
		if (settings.mode !== undefined) {
			this.mode = settings.mode;
		}
		if (settings.track !== undefined) {
			this.track = settings.track;
		}
		if (settings.volume !== undefined) {
			this.volume = settings.volume;
		}
		if (settings.enabled !== undefined) {
			this.enabled = settings.enabled;
		}

		this.sync();
	},
	unlock() {
		this.unlocked = true;
		this.sync();
	},
	shouldPlay() {
		return this.unlocked && this.enabled && this.mode !== "off" && Boolean(this.track);
	},
	sync() {
		if (!this.audio && !this.shouldPlay()) {
			return;
		}

		const audio = this.ensureAudio();
		audio.volume = MyMath.clamp(this.volume, 0, 1);

		if (!this.shouldPlay()) {
			if (!audio.paused) {
				audio.pause();
			}
			return;
		}

		if (this._loadedTrack !== this.track) {
			this._loadedTrack = this.track;
			audio.src = this.baseURL + encodeURIComponent(this.track);
			audio.currentTime = 0;
		}

		if (audio.paused) {
			audio.play().catch(() => {});
		}
	},
	handleEnded() {
		if (!this.shouldPlay()) {
			return;
		}

		if (this.mode === "single") {
			this.audio.currentTime = 0;
			this.audio.play().catch(() => {});
			return;
		}

		if (this.mode === "sequential") {
			this.playNext();
			return;
		}

		if (this.mode === "random") {
			this.playRandom();
		}
	},
	playNext() {
		const tracks = appConfig.musicTracks;
		if (!tracks || tracks.length === 0) {
			return;
		}

		const currentIndex = tracks.indexOf(this.track);
		const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % tracks.length;
		this.playTrack(tracks[nextIndex]);
	},
	playRandom() {
		const tracks = appConfig.musicTracks;
		if (!tracks || tracks.length === 0) {
			return;
		}

		const currentIndex = tracks.indexOf(this.track);
		let nextIndex = 0;

		if (tracks.length > 1) {
			do {
				nextIndex = Math.floor(Math.random() * tracks.length);
			} while (nextIndex === currentIndex);
		}

		this.playTrack(tracks[nextIndex]);
	},
	playTrack(track) {
		this.track = track;
		this._loadedTrack = track;

		const audio = this.ensureAudio();
		audio.src = this.baseURL + encodeURIComponent(track);
		audio.currentTime = 0;
		audio.play().catch(() => {});

		if (typeof this.onTrackChange === "function") {
			this.onTrackChange(track);
		}
	},
};
