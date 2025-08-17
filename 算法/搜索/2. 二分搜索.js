/**
 * 二分搜索，前提是数组是有序的。
 * 移动下标，缩小分区
 */
const arr = [1, 2, 3, 4, 5]
function binarySearch(arr, item) { 
  let l = 0
  let r = arr.length - 1
  while (l <= r) { 
    const mid = Math.floor((r - l) / 2)
    const el = arr[mid]
    if (el === item) { 
      return mid
    }
    if (el < item) {
      l = mid + 1
    } else { 
      r = mid - 1
    }
  }
  return -1
}

const idx = binarySearch(arr, 2)
console.log(idx)

/**
 * leetcode 21、合并两个有序链表
 * leetcode 374 猜数字大小
 * 
 * 
 * leetcode 用二分搜索求x的平方根
 * 
 * sort排序是什么算法，
 * 今天要学两个章节
 */