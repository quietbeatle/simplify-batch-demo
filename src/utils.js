// 날짜 포맷 함수 - 여러 곳에서 중복 사용되는 패턴
export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 사용자 이름 포맷 - 불필요하게 복잡한 로직
export function formatUserName(first, last) {
  let result = '';
  if (first !== null && first !== undefined && first !== '') {
    result = result + first;
  }
  if (last !== null && last !== undefined && last !== '') {
    if (result !== '') {
      result = result + ' ';
    }
    result = result + last;
  }
  return result;
}

// 배열에서 중복 제거 - 비효율적 구현
export function removeDuplicates(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      result.push(arr[i]);
    }
  }
  return result;
}

// 객체 깊은 복사 - 불필요하게 복잡
export function deepClone(obj) {
  if (obj === null) return null;
  if (obj === undefined) return undefined;
  if (typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    const newArr = [];
    for (let i = 0; i < obj.length; i++) {
      newArr.push(deepClone(obj[i]));
    }
    return newArr;
  }
  const newObj = {};
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    newObj[keys[i]] = deepClone(obj[keys[i]]);
  }
  return newObj;
}
