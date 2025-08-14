# URL Copy Helper - Chrome Extension

Chrome 브라우저에서 탭의 URL을 쉽게 복사할 수 있는 확장프로그램입니다.

## 기능

- **현재 탭 URL 복사**: 활성화된 탭의 URL을 클립보드에 복사
- **모든 탭 URL 복사**: 현재 창의 모든 탭 URL을 한 번에 복사
- **단축키 지원**:
  - `Ctrl+Shift+C` (Mac: `Cmd+Shift+C`): 현재 탭 URL 복사
  - `Ctrl+Shift+A` (Mac: `Cmd+Shift+A`): 모든 탭 URL 복사
- **옵션**:
  - 제목 포함: URL과 함께 페이지 제목도 복사
  - Markdown 형식: `[제목](URL)` 형식으로 복사

## 설치 방법

1. Chrome 브라우저에서 `chrome://extensions/` 접속
2. 우측 상단의 "개발자 모드" 활성화
3. "압축해제된 확장 프로그램을 로드합니다" 클릭
4. 이 프로젝트 폴더 선택

## 아이콘 생성

아이콘이 필요한 경우:
1. `icon.html` 파일을 브라우저에서 열기
2. 자동으로 3개 크기의 아이콘 파일이 다운로드됨 (16x16, 48x48, 128x128)
3. 다운로드된 아이콘 파일들을 프로젝트 폴더로 이동

## 파일 구조

```
copyurl/
├── manifest.json       # 확장프로그램 설정
├── popup.html         # 팝업 UI
├── popup.css          # 팝업 스타일
├── popup.js           # 팝업 기능
├── background.js      # 백그라운드 스크립트 (단축키 처리)
├── offscreen.html     # 오프스크린 문서
├── offscreen.js       # 오프스크린 스크립트
├── icon.html          # 아이콘 생성기
├── icon16.png         # 16x16 아이콘
├── icon48.png         # 48x48 아이콘
└── icon128.png        # 128x128 아이콘
```

## 사용 방법

1. 브라우저 툴바의 확장프로그램 아이콘 클릭
2. 원하는 복사 옵션 선택
3. 버튼 클릭 또는 단축키 사용

## 권한

- `tabs`: 탭 정보 접근
- `clipboardWrite`: 클립보드 쓰기
- `activeTab`: 활성 탭 접근
- `notifications`: 알림 표시
- `scripting`: 스크립트 실행
- `storage`: 설정 저장
- `offscreen`: 오프스크린 문서 생성