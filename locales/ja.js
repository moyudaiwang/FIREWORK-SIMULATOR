"use strict";

// 日本語の言語リソース
(function registerLocale(global) {
	global.__FIREWORKS_LOCALES__ = global.__FIREWORKS_LOCALES__ || {};
	global.__FIREWORKS_LOCALES__.ja = {
		common: {
			app: {
				title: "花火シミュレーター",
			},
			loading: {
				header: "読み込み中",
				status: "花火を組み立てています",
				ignite: "導火線に点火しています",
			},
			controls: {
				pause: "一時停止／再開",
				sound: "サウンドの切り替え",
				language: "言語の切り替え",
				settings: "設定を開く",
				closeSettings: "設定を閉じる",
				close: "閉じる",
			},
			menu: {
				title: "設定",
				shellType: "花火の種類",
				shellSize: "花火の大きさ",
				launchAngle: "打ち上げ角度",
				quality: "画質",
				skyLighting: "空の照明",
				scaleFactor: "ズーム",
				background: "カスタム背景",
				backgroundPlaceholder: "画像URL、または linear-gradient(...)",
				backgroundApply: "適用",
				backgroundClear: "クリア",
				sfx: "花火の効果音",
				sfxVolumeAria: "花火の効果音の音量",
				music: "BGM",
				musicVolumeAria: "BGMの音量",
				wordShell: "文字花火",
				wordTextPlaceholder: "複数は#で区切る",
				autoLaunch: "自動打ち上げ",
				finaleMode: "同時に多くの花火を打ち上げる",
				hideControls: "操作ボタンを隠す",
				fullscreen: "全画面",
				longExposure: "花火の火花を残す",
				snow: "雪のエフェクト",
				snowAria: "雪の量",
			},
			language: {
				title: "言語",
			},
			option: {
				quality: {
					low: "低",
					normal: "標準",
					high: "高",
				},
				sky: {
					none: "なし",
					dim: "暗い",
					normal: "標準",
				},
				music: {
					off: "オフ",
					single: "1曲リピート",
					sequential: "順番",
					random: "ランダム",
				},
				shell: {
					Random: "ランダム",
					Crackle: "クラックル",
					Crossette: "クロセット",
					Crysanthemum: "菊",
					"Falling Leaves": "落ち葉",
					Floral: "フローラル",
					Ghost: "ゴースト",
					"Horse Tail": "馬のしっぽ",
					Palm: "ヤシ",
					Ring: "リング",
					Meteor: "流星",
					Strobe: "ストロボ",
					Willow: "柳",
				},
			},
			background: {
				unset: "カスタム背景なし",
				loading: "背景を読み込み中",
				applied: "カスタム背景を適用しました",
				failed: "背景の読み込みに失敗しました。アドレスかスタイルを確認してください",
				usingUser: "Web 背景を使用中",
				invalidUserNoDefault: "Web 背景が無効です。既定の背景はありません",
				invalidUserFallback: "Web 背景が無効のため、コード既定の背景に戻しました",
				invalidBoth: "Web 背景とコード既定の背景がともに無効です",
				usingDefault: "コード既定の背景を使用中",
				invalidDefault: "コード既定の背景が無効です。何も表示していません",
			},
		},
		help: {
			shellType: {
				header: "花火の種類",
				body: "打ち上げる花火の種類です。「ランダム」を選ぶと、現在の組み合わせのリズムを保ちます。",
			},
			shellSize: {
				header: "花火の大きさ",
				body: "大きいほど開く範囲が広がり、端末への負荷も高くなります。",
			},
			launchAngle: {
				header: "打ち上げ角度",
				body: "打ち上げ時のランダムな傾きの範囲です。値が大きいほど左右に傾き、0 なら真上に打ち上がります。",
			},
			quality: {
				header: "画質",
				body: "画質が高いほど粒子が増えます。端末が重いときは下げてください。",
			},
			skyLighting: {
				header: "空の照明",
				body: "爆発時に背景を照らす強さを調整します。",
			},
			scaleFactor: {
				header: "ズーム",
				body: "見る距離を調整します。小さいほど花火全体が見えます。",
			},
			wordShell: {
				header: "文字花火",
				body: "既定ではオフです。オンにすると、ランダム任せではなく確実に文字花火が発生します。",
			},
			autoLaunch: {
				header: "自動打ち上げ",
				body: "オンにすると連続で花火を打ち上げます。オフでは画面をタップして打ち上げます。",
			},
			finaleMode: {
				header: "同時に多くの花火を打ち上げる",
				body: "オンにすると、自動打ち上げ時の間隔が詰まります。",
			},
			hideControls: {
				header: "操作ボタンを隠す",
				body: "上部のボタンを隠して、すっきりした画面にします。",
			},
			fullscreen: {
				header: "全画面",
				body: "ブラウザの全画面表示を切り替えます。",
			},
			longExposure: {
				header: "花火の火花を残す",
				body: "より長い残像を保ちます。",
			},
			background: {
				header: "カスタム背景",
				body: "画像URL、または `url(...)` や `linear-gradient(...)` などの背景スタイルを入力できます。Web 側の背景がコード既定より優先されます。",
			},
			music: {
				header: "BGM",
				body: "最初の項目で再生方法を選びます。オフは再生なし、1曲リピートは選択中の曲、順番はリスト順、ランダムは毎回ランダムに切り替えます。2つ目の項目で曲を選びます。下のスライダーで音量を調整します。",
			},
			sfx: {
				header: "花火の効果音",
				body: "打ち上げと爆発の効果音の音量を調整します。上部のサウンドボタンが主電源で、オフにすると効果音とBGMがともにミュートされます。",
			},
			snow: {
				header: "雪のエフェクト",
				body: "雪の量を調整します。既定の 0 でオフ、右へ動かすほど多くなります。雪が多いほど負荷が高いので、重いときは下げてください。",
			},
		},
	};
})(window);
