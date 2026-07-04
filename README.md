# 도서관 좌석 예약 시스템

대학 도서관 좌석 예약 시스템을 모티브로 한 개인 프로젝트입니다. 좌석 배치도에서 원하는 좌석을 선택해 예약하고, 시간이 지나면 자동으로 예약이 해제되는 흐름을 구현했습니다.

## 주요 기능

- 좌석 배치도 UI (예약 가능 / 예약됨 색상 구분)
- 좌석 클릭 시 로그인 후 예약 처리
- 예약 시 60초 타이머 자동 부여, 5초 단위로 잔여 시간 시각화
- 타이머 종료 시 자동 예약 해제
- 예약된 좌석 재클릭 시 예약 취소 가능
- 잘못된 경로 접근 시 에러 페이지 표시

## 기술 스택

**Frontend**: React, React Router, Axios
**Backend**: Express, CORS

## 실행 방법

### 1. 백엔드 (server)
```bash
cd server
npm install
npm install dotenv
cp .env.example .env
# .env 파일에 ADMIN_ID, ADMIN_PASSWORD 값 입력
node server.js
```

### 2. 프론트엔드 (client)
```bash
cd client
npm install
npm start
```

## 스크린샷

### 좌석 배치도
![좌석 배치도](./docs/screenshots/main.png)

### 예약 모달
![예약 모달](./docs/screenshots/modal.png)

### 예약된 좌석 (타이머 표시)
![예약된 좌석](./docs/screenshots/reserved.png)

## 개선이 필요한 부분

- 예약 상태와 타이머가 프론트엔드 state로만 관리되어, 새로고침 시 초기화됩니다. 실제 서비스라면 서버/DB에 예약 상태를 저장해 지속되도록 개선이 필요합니다.
- 인증은 단일 관리자 계정 기반 데모용 로그인이며, 실제 사용자별 인증 시스템은 아닙니다.

## 향후 개선 방향

- 예약 상태 백엔드 영속화 (DB 연동)
- 사용자별 로그인/인증 시스템
- 좌석 데이터 API 연동 (현재는 프론트에 하드코딩)
