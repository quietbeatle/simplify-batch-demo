# simplify-batch-demo

Claude Code `/simplify`와 `/batch` 실습용 샘플 프로젝트입니다.

## 프로젝트 구조

```
src/
├── utils.js         # 공통 유틸리티 (중복 로직, 비효율 패턴 포함)
├── user.js          # 사용자 모듈 (utils.js와 중복 구현)
├── order.js         # 주문 모듈 (중복 패턴, 비효율 순회)
├── logger.js        # 로깅 유틸리티
├── payment.js       # 결제 모듈 (console.log 산재)
├── notification.js  # 알림 모듈 (console.log 산재)
└── inventory.js     # 재고 모듈 (console.log 산재)
```

## 실습 시나리오

### `/simplify` 실습
`utils.js`, `user.js`, `order.js`에 의도적으로 포함된 코드 이슈를 `/simplify`로 리뷰·수정합니다.

### `/batch` 실습
`payment.js`, `notification.js`, `inventory.js`에 산재된 `console.log`를 `logger.js`의 logger로 일괄 교체합니다.
