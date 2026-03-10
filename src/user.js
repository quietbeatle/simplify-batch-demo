// 사용자 데이터 처리 모듈

// formatDate와 동일한 로직을 중복 구현
function getFormattedDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + dd;
}

export function createUser(firstName, lastName, email) {
  // formatUserName과 동일한 로직을 중복 구현
  let fullName = '';
  if (firstName !== null && firstName !== undefined && firstName !== '') {
    fullName = fullName + firstName;
  }
  if (lastName !== null && lastName !== undefined && lastName !== '') {
    if (fullName !== '') {
      fullName = fullName + ' ';
    }
    fullName = fullName + lastName;
  }

  return {
    name: fullName,
    email: email,
    createdAt: getFormattedDate(new Date()),
    updatedAt: getFormattedDate(new Date()),
  };
}

export function updateUser(user, updates) {
  // deepClone과 동일한 로직을 중복 구현
  const cloned = JSON.parse(JSON.stringify(user));
  const keys = Object.keys(updates);
  for (let i = 0; i < keys.length; i++) {
    cloned[keys[i]] = updates[keys[i]];
  }
  cloned.updatedAt = getFormattedDate(new Date());
  return cloned;
}

export function findUsers(users, criteria) {
  const results = [];
  for (let i = 0; i < users.length; i++) {
    let match = true;
    const keys = Object.keys(criteria);
    for (let j = 0; j < keys.length; j++) {
      if (users[i][keys[j]] !== criteria[keys[j]]) {
        match = false;
        break;
      }
    }
    if (match) {
      results.push(users[i]);
    }
  }
  return results;
}

// 중복 사용자 제거 - removeDuplicates와 동일 패턴
export function getUniqueUsers(users) {
  const seen = [];
  const result = [];
  for (let i = 0; i < users.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < seen.length; j++) {
      if (users[i].email === seen[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      seen.push(users[i].email);
      result.push(users[i]);
    }
  }
  return result;
}
