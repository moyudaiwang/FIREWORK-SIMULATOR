"use strict";

// 한국어 언어 리소스
(function registerLocale(global) {
	global.__FIREWORKS_LOCALES__ = global.__FIREWORKS_LOCALES__ || {};
	global.__FIREWORKS_LOCALES__.ko = {
		common: {
			app: {
				title: "불꽃놀이 시뮬레이터",
			},
			loading: {
				header: "로딩 중",
				status: "불꽃놀이를 조립하는 중",
				ignite: "도화선에 점화하는 중",
			},
			controls: {
				pause: "일시정지 또는 재개",
				sound: "소리 전환",
				language: "언어 전환",
				settings: "설정 열기",
				closeSettings: "설정 닫기",
				close: "닫기",
			},
			menu: {
				title: "설정",
				shellType: "불꽃 종류",
				shellSize: "불꽃 크기",
				launchAngle: "발사 각도",
				quality: "화질",
				skyLighting: "하늘 밝히기",
				scaleFactor: "확대/축소",
				background: "사용자 배경",
				backgroundPlaceholder: "이미지 주소 또는 linear-gradient(...)",
				backgroundApply: "적용",
				backgroundClear: "지우기",
				sfx: "불꽃 효과음",
				sfxVolumeAria: "불꽃 효과음 볼륨",
				music: "배경 음악",
				musicVolumeAria: "배경 음악 볼륨",
				wordShell: "문자 불꽃",
				wordTextPlaceholder: "여러 개는 #로 구분",
				autoLaunch: "자동 발사",
				finaleMode: "한 번에 더 많은 불꽃 발사",
				hideControls: "컨트롤 버튼 숨기기",
				fullscreen: "전체 화면",
				longExposure: "불꽃 잔상 남기기",
				snow: "눈 효과",
				snowAria: "눈의 양",
			},
			language: {
				title: "언어",
			},
			option: {
				quality: {
					low: "낮음",
					normal: "보통",
					high: "높음",
				},
				sky: {
					none: "없음",
					dim: "어둡게",
					normal: "보통",
				},
				music: {
					off: "끔",
					single: "한 곡 반복",
					sequential: "순서대로",
					random: "무작위",
				},
				shell: {
					Random: "무작위",
					Crackle: "크래클",
					Crossette: "크로셋",
					Crysanthemum: "국화",
					"Falling Leaves": "낙엽",
					Floral: "플로럴",
					Ghost: "고스트",
					"Horse Tail": "말꼬리",
					Palm: "야자",
					Ring: "링",
					Meteor: "유성",
					Strobe: "스트로보",
					Willow: "버드나무",
				},
			},
			background: {
				unset: "사용자 배경 없음",
				loading: "배경 불러오는 중",
				applied: "사용자 배경을 적용했습니다",
				failed: "배경을 불러오지 못했습니다. 주소나 스타일을 확인하세요",
				usingUser: "웹 배경 사용 중",
				invalidUserNoDefault: "웹 배경이 유효하지 않으며 기본 배경이 없습니다",
				invalidUserFallback: "웹 배경이 유효하지 않아 코드 기본 배경으로 되돌렸습니다",
				invalidBoth: "웹 배경과 코드 기본 배경이 모두 유효하지 않습니다",
				usingDefault: "코드 기본 배경 사용 중",
				invalidDefault: "코드 기본 배경이 유효하지 않아 표시하지 않습니다",
			},
		},
		help: {
			shellType: {
				header: "불꽃 종류",
				body: "발사할 불꽃 종류입니다. 무작위를 선택하면 현재 구성의 리듬을 유지합니다.",
			},
			shellSize: {
				header: "불꽃 크기",
				body: "클수록 펼쳐지는 범위가 넓어지고 기기 부담도 커집니다.",
			},
			launchAngle: {
				header: "발사 각도",
				body: "발사할 때의 무작위 기울기 범위입니다. 값이 클수록 좌우로 기울고, 0이면 수직으로 발사됩니다.",
			},
			quality: {
				header: "화질",
				body: "화질이 높을수록 입자가 많아집니다. 기기가 버거우면 낮추세요.",
			},
			skyLighting: {
				header: "하늘 밝히기",
				body: "폭발할 때 배경을 밝히는 강도를 조절합니다.",
			},
			scaleFactor: {
				header: "확대/축소",
				body: "보는 거리를 조절합니다. 값이 작을수록 불꽃 전체가 보입니다.",
			},
			wordShell: {
				header: "문자 불꽃",
				body: "기본은 꺼짐입니다. 켜면 무작위 확률에 의존하지 않고 문자 불꽃이 확실히 발생합니다.",
			},
			autoLaunch: {
				header: "자동 발사",
				body: "켜면 불꽃이 연속으로 발사됩니다. 끄면 화면을 눌러 발사합니다.",
			},
			finaleMode: {
				header: "한 번에 더 많은 불꽃 발사",
				body: "켜면 자동 발사 단계에서 간격이 촘촘해집니다.",
			},
			hideControls: {
				header: "컨트롤 버튼 숨기기",
				body: "상단 버튼을 숨겨 더 깔끔한 화면을 보여줍니다.",
			},
			fullscreen: {
				header: "전체 화면",
				body: "브라우저 전체 화면 모드를 전환합니다.",
			},
			longExposure: {
				header: "불꽃 잔상 남기기",
				body: "더 긴 잔상을 남깁니다.",
			},
			background: {
				header: "사용자 배경",
				body: "이미지 주소 또는 `url(...)` 이나 `linear-gradient(...)` 같은 배경 스타일을 입력할 수 있습니다. 웹 배경이 코드 기본 배경보다 우선합니다.",
			},
			music: {
				header: "배경 음악",
				body: "첫 번째 항목은 재생 방식을 정합니다. 끔은 재생하지 않고, 한 곡 반복은 선택한 곡, 순서대로는 목록 순서, 무작위는 매번 무작위로 전환합니다. 두 번째 항목에서 곡을 선택합니다. 아래 슬라이더로 음량을 조절합니다.",
			},
			sfx: {
				header: "불꽃 효과음",
				body: "발사와 폭발 효과음의 볼륨을 조절합니다. 상단 사운드 버튼이 총 스위치이며, 끄면 효과음과 배경 음악이 모두 음소거됩니다.",
			},
			snow: {
				header: "눈 효과",
				body: "눈의 양을 조절합니다. 기본값 0은 끔, 오른쪽으로 갈수록 많아집니다. 눈이 많을수록 부담이 크니 기기가 버거우면 낮추세요.",
			},
		},
	};
})(window);
