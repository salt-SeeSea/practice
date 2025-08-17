/**
 * 选择排序
 *
 */

/**
 * 从小排到大，
 * arr[i]是第i小大，依次与后面的i+1的项进行比较，
 * 若arr[i]大于arr[i+1]则arr[i]和arr[i+1]项进行交换，
 * 这轮比较下来得到arr[0-i]从小排到大的数组
 */
const arr = [1, 3, 4, 2, 9, 7, 4, 2, 8]

function selectionSort(arr) { 
  const length = arr.length
  // 比较的次数，比较的“擂位”arr[i]
  for (let i = 0; i < length - 1; ++i) { 
    // 比较arr[i]项的位置和arr[i]之后的数进行比较。第一次轮完，得到arr[0]为数组最小的元素
    for (let j = i + 1; j < length; ++j) { 
      if (arr[i] > arr[j]) { 
        [arr[i], arr[j]] = [arr[j], arr[i]]
      }
    }
  }
  return arr
}

const selectionAns = selectionSort(arr)
console.log(selectionAns)


