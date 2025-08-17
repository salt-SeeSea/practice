/**
 * 快速排序
 * 在数组中选择一个基准的元素，然后将比基准元素大的放到将要插入基准元素的位置的后面，将比基准元素小的元素放到将要插入基准元素的位置前面
 * 一轮下来，排序好基准元素，然后将基准元素插入对应的位置。
 * 后面，对基准元素前面的元素和基准后面的元素分别再进行上面的排序步骤
 * 时间复杂度：N*logN
 */

const arr = [1, 3, 4, 2, 9, 7, 4, 2, 8]
function quickSort(arr) { 
  const length = arr.length
  if (length <= 1) { 
    return arr
  }
  const left = []
  const right = []
  const pick = arr[0]
  for (let i = 1; i < length; ++i) { 
    if (arr[i] <= pick) { 
      left.push(arr[i])
    } else {
      right.push(arr[i])
    }
  }
  return [...quickSort(left), pick, ...quickSort(right)]
}

const ans = quickSort(arr)
console.log(ans)