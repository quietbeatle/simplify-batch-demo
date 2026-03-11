// 알림 모듈
import { logger } from './logger.js';

export function sendEmailNotification(to, subject, body) {
  logger.info('Sending email to:', to);
  logger.info('Subject:', subject);

  // 이메일 전송 시뮬레이션
  const result = {
    success: true,
    messageId: 'MSG-' + Date.now(),
    to: to,
    subject: subject,
  };

  logger.info('Email sent successfully:', result.messageId);
  return result;
}

export function sendSmsNotification(phoneNumber, message) {
  logger.info('Sending SMS to:', phoneNumber);
  logger.info('Message:', message);

  const result = {
    success: true,
    smsId: 'SMS-' + Date.now(),
    to: phoneNumber,
  };

  logger.info('SMS sent successfully:', result.smsId);
  return result;
}

export function logNotificationHistory(notification) {
  logger.info('Logging notification:', notification);
  logger.info('Timestamp:', new Date().toISOString());
  return { logged: true };
}
