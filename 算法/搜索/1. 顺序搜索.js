/**
 * 顺序搜索
 * 时间复杂度N
 */
const arr = [1, 3, 4, 2, 9, 7, 4, 2, 8]

function sequentialSearch(arr, item) { 
  const length = arr.length
  for (let i = 0; i < length; ++i) { 
    if (item === arr[i]) { 
      return i
    }
  }
  return -1
}

const idx = sequentialSearch(arr, 2)
console.log(idx)