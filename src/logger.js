// 로깅 유틸리티 - 현재 console.log를 직접 사용 중
// /batch로 전체 파일의 console.log를 이 logger로 교체하는 실습에 활용

export const logger = {
  info(message, data) {
    console.log(`[INFO] ${message}`, data || '');
  },
  warn(message, data) {
    console.log(`[WARN] ${message}`, data || '');
  },
  error(message, data) {
    console.log(`[ERROR] ${message}`, data || '');
  },
};
