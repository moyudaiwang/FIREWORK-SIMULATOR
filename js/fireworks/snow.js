/*
Copyright © 2026 - 2027 MoYu. All rights reserved.
本项目采用 Apache-2.0 许可证
简而言之，你可以自由使用、修改和分享本项目的代码，但前提是在其衍生作品中必须保留原始许可证和版权信息，并且必须以相同的许可证发布所有修改过的代码。
*/

"use strict";

(function initFireworksSnow(global) {
	const SPRITE_SIZE = 64;

	function createCanvas(width, height) {
		if (typeof OffscreenCanvas === "function") {
			return new OffscreenCanvas(width, height);
		}

		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		return canvas;
	}

	// 离屏预渲染雪花贴图，运行时只做 drawImage，避免每帧重建渐变/路径
	function createSnowflakeSprite(variant) {
		const size = SPRITE_SIZE;
		const canvas = createCanvas(size, size);
		const ctx = canvas.getContext("2d");
		const center = size / 2;
		const radius = center - 2;

		if (variant === "dot") {
			const gradient = ctx.createRadialGradient(center, center, 0, center, center, radius);
			gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
			gradient.addColorStop(0.45, "rgba(255, 255, 255, 0.6)");
			gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
			ctx.fillStyle = gradient;
			ctx.beginPath();
			ctx.arc(center, center, radius, 0, Math.PI * 2);
			ctx.fill();
			return canvas;
		}

		// 六角晶体：主干 + 侧枝。把轮廓先构建成 Path2D，再用「多遍描边 + 阴影模糊」
		// 叠加出光晕/晕染，避免放大后每根主分支都锐利可见、黑白分明。
		const path = new Path2D();

		for (let index = 0; index < 6; index += 1) {
			const angle = (Math.PI / 3) * index;
			path.moveTo(center, center);
			path.lineTo(center + Math.cos(angle) * radius, center + Math.sin(angle) * radius);

			const branchX = center + Math.cos(angle) * radius * 0.6;
			const branchY = center + Math.sin(angle) * radius * 0.6;
			const branchLength = radius * 0.32;
			[-1, 1].forEach((direction) => {
				const branchAngle = angle + direction * (Math.PI / 4);
				path.moveTo(branchX, branchY);
				path.lineTo(branchX + Math.cos(branchAngle) * branchLength, branchY + Math.sin(branchAngle) * branchLength);
			});
		}

		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		ctx.shadowColor = "rgba(255, 255, 255, 0.9)";

		// 外层光晕：最宽、最淡，负责整体晕染
		ctx.shadowBlur = size * 0.14;
		ctx.lineWidth = size * 0.09;
		ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
		ctx.stroke(path);

		// 中层柔光：收窄、提亮，形成发光感
		ctx.shadowBlur = size * 0.09;
		ctx.lineWidth = size * 0.05;
		ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
		ctx.stroke(path);

		// 内芯：仍然柔和、非纯白硬线，只用于暗示结构
		ctx.shadowBlur = size * 0.05;
		ctx.lineWidth = size * 0.022;
		ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
		ctx.stroke(path);

		// 整体柔光核，让雪片有体积感而不是线稿
		ctx.shadowBlur = 0;
		const glow = ctx.createRadialGradient(center, center, 0, center, center, radius * 0.62);
		glow.addColorStop(0, "rgba(255, 255, 255, 0.55)");
		glow.addColorStop(0.5, "rgba(255, 255, 255, 0.18)");
		glow.addColorStop(1, "rgba(255, 255, 255, 0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(center, center, radius * 0.62, 0, Math.PI * 2);
		ctx.fill();

		return canvas;
	}

	function randomBetween(min, max) {
		return min + Math.random() * (max - min);
	}

	function createSnowSystem(stage, options) {
		const getLevel = options.getLevel;
		const getQuality = options.getQuality;
		const ctx = stage.ctx;
		const dotSprite = createSnowflakeSprite("dot");
		const crystalSprite = createSnowflakeSprite("crystal");
		const flakes = [];
		let elapsed = 0;
		let needsClear = false;

		function readLevel() {
			return Math.min(Math.max(Number(getLevel()) || 0, 0), 1);
		}

		function targetCount() {
			const level = readLevel();
			if (level <= 0) {
				return 0;
			}

			const area = stage.width * stage.height;
			const baseCount = Math.min(320, Math.max(30, Math.round(area / 12000)));
			const quality = Number(getQuality()) || 2;
			const qualityFactor = quality <= 1 ? 0.55 : quality >= 3 ? 1.3 : 1;
			return Math.round(baseCount * qualityFactor * (0.15 + 0.85 * level));
		}

		function assignFlake(flake, spreadVertically) {
			const depth = Math.pow(Math.random(), 0.7);
			flake.depth = depth;
			flake.r = randomBetween(0.7, 3.4) * (0.6 + depth * 0.8);
			flake.alpha = 0.28 + depth * 0.62;
			flake.vy = randomBetween(0.3, 1.15) * (0.7 + depth * 0.6);
			flake.swayAmp = randomBetween(0.08, 0.25);
			flake.swayFreq = randomBetween(0.4, 1.1);
			flake.swayPhase = Math.random() * Math.PI * 2;
			flake.rot = Math.random() * Math.PI * 2;
			flake.rotSpeed = randomBetween(-0.035, 0.035);
			flake.tumbleAmp = randomBetween(0.02, 0.1);
			flake.tumbleFreq = randomBetween(0.3, 1.0);
			flake.tumblePhase = Math.random() * Math.PI * 2;
			flake.scale = 1;
			flake.sprite = flake.r < 1.5 ? dotSprite : crystalSprite;
			flake.x = Math.random() * stage.width;
			flake.y = spreadVertically ? Math.random() * stage.height : -flake.r - Math.random() * 40;
		}

		function syncFlakeCount() {
			const target = targetCount();
			if (target > flakes.length) {
				while (flakes.length < target) {
					const flake = {};
					assignFlake(flake, true);
					flakes.push(flake);
				}
			} else if (target < flakes.length) {
				flakes.length = target;
			}
		}

		function handleResize() {
			syncFlakeCount();
			for (let index = 0; index < flakes.length; index += 1) {
				const flake = flakes[index];
				if (flake.x > stage.width) {
					flake.x = Math.random() * stage.width;
				}
			}
			needsClear = true;
		}

		function update(frameTime, lag) {
			if (readLevel() <= 0) {
				if (flakes.length > 0) {
					flakes.length = 0;
					needsClear = true;
				}
				return;
			}

			elapsed += frameTime;
			syncFlakeCount();

			const width = stage.width;
			const height = stage.height;
			const wind = Math.sin(elapsed * 0.0002) * 0.5 + Math.sin(elapsed * 0.00007 + 1.7) * 0.3;

			for (let index = 0; index < flakes.length; index += 1) {
				const flake = flakes[index];
				const sway = Math.sin(elapsed * 0.001 * flake.swayFreq + flake.swayPhase) * flake.swayAmp;
				flake.x += (wind * flake.depth + sway) * lag;
				flake.y += flake.vy * lag;
				flake.rot += flake.rotSpeed * lag;
				flake.scale = 1 + Math.sin(elapsed * 0.001 * flake.tumbleFreq + flake.tumblePhase) * flake.tumbleAmp;

				if (flake.y - flake.r > height || flake.x < -60 || flake.x > width + 60) {
					assignFlake(flake, false);
				}
			}
		}

		function clearCanvas() {
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.globalAlpha = 1;
			ctx.clearRect(0, 0, stage.naturalWidth, stage.naturalHeight);
		}

		function render() {
			if (flakes.length === 0) {
				if (needsClear) {
					clearCanvas();
					needsClear = false;
				}
				return;
			}

			const dpr = stage.dpr;
			clearCanvas();
			for (let index = 0; index < flakes.length; index += 1) {
				const flake = flakes[index];
				const scale = flake.r * flake.scale * dpr;
				const cos = Math.cos(flake.rot) * scale;
				const sin = Math.sin(flake.rot) * scale;
				ctx.setTransform(cos, sin, -sin, cos, flake.x * dpr, flake.y * dpr);
				ctx.globalAlpha = flake.alpha;
				ctx.drawImage(flake.sprite, -1, -1, 2, 2);
			}

			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.globalAlpha = 1;
		}

		stage.addEventListener("resize", handleResize);
		syncFlakeCount();

		return { update, render };
	}

	global.FireworksSnow = Object.freeze({ createSnowSystem });
})(window);
