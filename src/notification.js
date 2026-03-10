// 알림 모듈

export function sendEmailNotification(to, subject, body) {
  console.log('Sending email to:', to);
  console.log('Subject:', subject);

  // 이메일 전송 시뮬레이션
  const result = {
    success: true,
    messageId: 'MSG-' + Date.now(),
    to: to,
    subject: subject,
  };

  console.log('Email sent successfully:', result.messageId);
  return result;
}

export function sendSmsNotification(phoneNumber, message) {
  console.log('Sending SMS to:', phoneNumber);
  console.log('Message:', message);

  const result = {
    success: true,
    smsId: 'SMS-' + Date.now(),
    to: phoneNumber,
  };

  console.log('SMS sent successfully:', result.smsId);
  return result;
}

export function logNotificationHistory(notification) {
  console.log('Logging notification:', notification);
  console.log('Timestamp:', new Date().toISOString());
  return { logged: true };
}
