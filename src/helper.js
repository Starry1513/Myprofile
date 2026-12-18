import { useCallback, useRef, useState } from "react";

export const upChar = (string, index, value) => {
  return string.substring(0, index) + value + string.substring(index + 1);
}

export const stringify = (obj) => {
  return JSON.stringify(obj);
}

export const parse = (string) => {
  return JSON.parse(string);
} 

export const deepCopy = (obj) => {
  return structuredClone(obj);
}

export const deepEqual = (obj1, obj2) => {
  if (obj1 === obj2) {
    return true;
  }

  if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (let key of keys1) {
    if (!Object.prototype.hasOwnProperty.call(obj2, key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}

export const useStateRef = (init) => {
  const [state, setState] = useState(init);
  const ref = useRef(state);
  const set = useCallback((val) => {
    ref.current = ref.current = typeof val === "function" ? val(ref.current) : val;
    setState(ref.current);
  }, []);
  return [state, set, ref];
}
