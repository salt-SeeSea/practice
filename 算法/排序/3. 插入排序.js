/**
 * 插入排序
 * 1. 从第二位i开始往前比较，j从i=1-1开始，若是arr[i]
 * 2. 第一次排序完，得到arr[0-i]的排序好的数组
 * ❌不熟
 */


const arr = [1, 3, 4, 2, 9, 7, 4, 2, 8]


function insertionSort(arr) {
  const length = arr.length
  for (let i = 1; i < length; ++i){
    const target = arr[i]
    let j = i
    while (j > 0) { 
      if (target < arr[j-1]) {
        arr[j] = arr[j-1]
      } else { 
        // 找到第一个大于等于的位置arr[j]>=arr[i]，即是arr[i]可插入的正确位置
        break
      }
      j--
    }
    arr[j] = target
  }
}

const ans = insertionSort(arr)
console.log(ans)
