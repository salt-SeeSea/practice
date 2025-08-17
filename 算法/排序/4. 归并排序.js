/**
 * 归并排序
 * 将数组一分为二，不断拆分（长度为一），然后在有序的一分为二的数组下合并。
 */

const arr = [1, 3, 4, 2, 9, 7, 4, 2, 8]
function mergeSort(arr) { 
  // 最开始只返回含有一个元素的有序数组
  if (arr.length <= 1) { 
    return arr
  }
  const mid = Math.floor(arr.length / 2)
  const leftOrderArr = mergeSort(arr.slice(0, mid))
  const rightOrderArr = mergeSort(arr.slice(mid))
  const orderArr = []
  while (leftOrderArr.length && rightOrderArr.length) { 
    if (leftOrderArr[0] < rightOrderArr[0]) {
      orderArr.push(leftOrderArr.shift())
    } else { 
      orderArr.push(rightOrderArr.shift())
    }
  }
  if (leftOrderArr.length) { 
    orderArr.push(...leftOrderArr)
  }
  if (rightOrderArr.length) { 
    orderArr.push(...rightOrderArr)
  }
  return orderArr
}
const ans = mergeSort(arr)

console.log(ans)