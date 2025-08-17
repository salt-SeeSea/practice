/**
 * 冒泡排序
 */

const arr = [1, 3, 4, 2, 9, 7, 4, 2, 8]

// 从小排序到大。
// 从arr[i]项开始进行比较，arr[j]和相邻项arr[j+1]进行比较
function bubbleSort(arr) { 
  const length = arr.length
  // 比较的次数
  for (let i = 0; i < length - 1; ++i) { 
    // 与相邻的项进行开始比较交换，第一次轮完最大的元素在最右边
    for (let j = 0; j < length - 1 - i; ++j) { 
      if (arr[j] > arr[j + 1]) { 
        const tmp = arr[j]
        arr[j] = arr[j + 1]
        arr[j+1] = tmp
      }
    }
  }
  return arr
}

const bubbleAns = bubbleSort(arr)
console.log('bubbleAns_______', bubbleAns)