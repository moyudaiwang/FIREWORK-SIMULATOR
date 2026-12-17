"use strict";

// 简体中文文案资源（默认 / 兜底语言）
(function registerLocale(global) {
	global.__FIREWORKS_LOCALES__ = global.__FIREWORKS_LOCALES__ || {};
	global.__FIREWORKS_LOCALES__["zh-CN"] = {
		common: {
			app: {
				title: "烟花模拟器",
			},
			loading: {
				header: "加载中",
				status: "正在装配烟花",
				ignite: "正在点燃导火线",
			},
			controls: {
				pause: "暂停或继续",
				sound: "切换声音",
				language: "切换语言",
				settings: "打开设置",
				closeSettings: "关闭设置",
				close: "关闭",
			},
			menu: {
				title: "设置",
				shellType: "烟花类型",
				shellSize: "烟花大小",
				launchAngle: "发射角度",
				quality: "画质",
				skyLighting: "照亮天空",
				scaleFactor: "缩放",
				background: "自定义背景",
				backgroundPlaceholder: "图片地址，或 linear-gradient(...)",
				backgroundApply: "应用",
				backgroundClear: "清除",
				sfx: "烟花音效",
				sfxVolumeAria: "烟花音效音量",
				music: "背景音乐",
				musicVolumeAria: "背景音乐音量",
				wordShell: "文字烟花",
				wordTextPlaceholder: "多个用#分隔",
				autoLaunch: "自动放烟花",
				finaleMode: "同时放更多的烟花",
				hideControls: "隐藏控制按钮",
				fullscreen: "全屏",
				longExposure: "保留烟花的火花",
				snow: "下雪效果",
				snowAria: "下雪量",
			},
			language: {
				title: "语言",
			},
			option: {
				quality: {
					low: "低",
					normal: "正常",
					high: "高",
				},
				sky: {
					none: "不",
					dim: "暗",
					normal: "正常",
				},
				music: {
					off: "关闭",
					single: "单曲",
					sequential: "顺序",
					random: "随机",
				},
				shell: {
					Random: "随机",
					Crackle: "噼啪",
					Crossette: "十字",
					Crysanthemum: "菊花",
					"Falling Leaves": "落叶",
					Floral: "繁花",
					Ghost: "幽灵",
					"Horse Tail": "马尾",
					Palm: "棕榈",
					Ring: "圆环",
					Meteor: "流星",
					Strobe: "频闪",
					Willow: "垂柳",
				},
			},
			background: {
				unset: "未设置自定义背景",
				loading: "正在加载背景",
				applied: "自定义背景已应用",
				failed: "背景加载失败，请检查地址或样式",
				usingUser: "正在使用网页端背景",
				invalidUserNoDefault: "网页端背景无效，当前未设置默认背景",
				invalidUserFallback: "网页端背景无效，已回退到代码默认背景",
				invalidBoth: "网页端背景和代码默认背景都无效",
				usingDefault: "正在使用代码默认背景",
				invalidDefault: "代码默认背景无效，当前未显示背景",
			},
		},
		help: {
			shellType: {
				header: "烟花类型",
				body: "你要放的烟花类型。选择随机，可以保持当前作品原本的组合节奏。",
			},
			shellSize: {
				header: "烟花大小",
				body: "烟花越大，绽放范围越大，对设备性能的压力也越高。",
			},
			launchAngle: {
				header: "发射角度",
				body: "烟花发射时的随机倾角范围。数值越大，烟花越容易向左右两侧倾斜升空；选 0 则垂直向上发射。",
			},
			quality: {
				header: "画质",
				body: "画质越高，粒子数量越多。设备吃力时直接降低画质。",
			},
			skyLighting: {
				header: "照亮天空",
				body: "控制烟花爆炸时对背景的照亮强度。",
			},
			scaleFactor: {
				header: "缩放",
				body: "调整观察距离。数值越小，看到的烟花越完整。",
			},
			wordShell: {
				header: "文字烟花",
				body: "默认关闭。开启后，系统会稳定触发文字烟花，不再依赖随机概率。",
			},
			autoLaunch: {
				header: "自动放烟花",
				body: "开启后自动连续放烟花。关闭后只能通过点击屏幕发射。",
			},
			finaleMode: {
				header: "同时放更多的烟花",
				body: "开启后会在自动发射阶段加密节奏。",
			},
			hideControls: {
				header: "隐藏控制按钮",
				body: "隐藏顶部按钮，保留更干净的观看画面。",
			},
			fullscreen: {
				header: "全屏",
				body: "切换浏览器全屏模式。",
			},
			longExposure: {
				header: "保留烟花的火花",
				body: "保留更长的拖尾痕迹。",
			},
			background: {
				header: "自定义背景",
				body: "支持输入图片地址，也支持输入 `url(...)` 或 `linear-gradient(...)` 这类背景样式。网页端背景优先于代码默认背景。",
			},
			music: {
				header: "背景音乐",
				body: "第一个选项控制播放方式：关闭不播放，单曲循环播放当前选中的音乐，顺序则按下拉框列表顺序循环播放，随机则每首播完后随机切换下一首。第二个选项选择曲目。下方滑条单独调节背景音乐音量。",
			},
			sfx: {
				header: "烟花音效",
				body: "调节烟花发射与爆炸音效的音量。顶部的声音按钮是总开关，关闭后烟花音效和背景音乐都会静音。",
			},
			snow: {
				header: "下雪效果",
				body: "调节下雪量的大小。默认 0 表示关闭，向右拖动雪花越多。雪量越大对设备性能的压力越高，设备吃力时可适当降低。",
			},
		},
	};
})(window);
