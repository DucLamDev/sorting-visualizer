export interface SortStep {
  array: number[];
  active: [number, number] | [];
  pivot: number | null;
  swapping: boolean;
  sorted: number[];
  comparing: boolean;
  description: string;
  phase?: string;
  // For merge sort tree visualization
  subarrays?: { arr: number[]; level: number; position: number }[];
  // For insertion sort "lifted" element
  lifted?: number | null;
  liftedValue?: number | null;
  // For quick sort partitions
  partitionLeft?: number;
  partitionRight?: number;
  // For selection sort min tracking
  minIndex?: number;
}

// ========== BUBBLE SORT ==========
export function* bubbleSort(inputArr: number[]): Generator<SortStep> {
  const arr = [...inputArr];
  const n = arr.length;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      // Comparing step
      yield {
        array: [...arr],
        active: [j, j + 1],
        pivot: null,
        swapping: false,
        sorted: [...sorted],
        comparing: true,
        description: `So sánh ${arr[j]} và ${arr[j + 1]}`,
        phase: 'comparing',
      };

      if (arr[j] > arr[j + 1]) {
        // Swap step
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        yield {
          array: [...arr],
          active: [j, j + 1],
          pivot: null,
          swapping: true,
          sorted: [...sorted],
          comparing: false,
          description: `Hoán đổi ${arr[j + 1]} và ${arr[j]} vì ${arr[j + 1]} > ${arr[j]}`,
          phase: 'swapping',
        };
      }
    }
    sorted.push(n - 1 - i);
    if (!swapped) break;
  }

  // Mark all as sorted
  const allSorted = arr.map((_, idx) => idx);
  yield {
    array: [...arr],
    active: [],
    pivot: null,
    swapping: false,
    sorted: allSorted,
    comparing: false,
    description: 'Sắp xếp hoàn tất!',
    phase: 'done',
  };
}

// ========== SELECTION SORT ==========
export function* selectionSort(inputArr: number[]): Generator<SortStep> {
  const arr = [...inputArr];
  const n = arr.length;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    yield {
      array: [...arr],
      active: [i, i],
      pivot: null,
      swapping: false,
      sorted: [...sorted],
      comparing: false,
      description: `Bắt đầu vòng ${i + 1}: Tìm phần tử nhỏ nhất từ vị trí ${i}`,
      phase: 'start-round',
      minIndex: minIdx,
    };

    for (let j = i + 1; j < n; j++) {
      yield {
        array: [...arr],
        active: [minIdx, j],
        pivot: null,
        swapping: false,
        sorted: [...sorted],
        comparing: true,
        description: `So sánh min hiện tại (${arr[minIdx]}) với ${arr[j]}`,
        phase: 'comparing',
        minIndex: minIdx,
      };

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        yield {
          array: [...arr],
          active: [minIdx, j],
          pivot: null,
          swapping: false,
          sorted: [...sorted],
          comparing: false,
          description: `Cập nhật min mới = ${arr[minIdx]} tại vị trí ${minIdx}`,
          phase: 'new-min',
          minIndex: minIdx,
        };
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      yield {
        array: [...arr],
        active: [i, minIdx],
        pivot: null,
        swapping: true,
        sorted: [...sorted],
        comparing: false,
        description: `Hoán đổi ${arr[minIdx]} với ${arr[i]} (đưa min về vị trí ${i})`,
        phase: 'swapping',
        minIndex: minIdx,
      };
    }

    sorted.push(i);
  }

  sorted.push(n - 1);
  yield {
    array: [...arr],
    active: [],
    pivot: null,
    swapping: false,
    sorted: arr.map((_, idx) => idx),
    comparing: false,
    description: 'Sắp xếp hoàn tất!',
    phase: 'done',
  };
}

// ========== INSERTION SORT ==========
export function* insertionSort(inputArr: number[]): Generator<SortStep> {
  const arr = [...inputArr];
  const n = arr.length;
  const sorted: number[] = [0];

  yield {
    array: [...arr],
    active: [],
    pivot: null,
    swapping: false,
    sorted: [0],
    comparing: false,
    description: `Phần tử đầu tiên (${arr[0]}) coi như đã sắp xếp`,
    phase: 'init',
    lifted: null,
    liftedValue: null,
  };

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    // Lift element
    yield {
      array: [...arr],
      active: [i, i],
      pivot: null,
      swapping: false,
      sorted: [...sorted],
      comparing: false,
      description: `Nhấc phần tử ${key} lên (vị trí ${i})`,
      phase: 'lifting',
      lifted: i,
      liftedValue: key,
    };

    while (j >= 0 && arr[j] > key) {
      yield {
        array: [...arr],
        active: [j, i],
        pivot: null,
        swapping: false,
        sorted: [...sorted],
        comparing: true,
        description: `So sánh ${arr[j]} > ${key} → dịch ${arr[j]} sang phải`,
        phase: 'shifting',
        lifted: i,
        liftedValue: key,
      };

      arr[j + 1] = arr[j];
      j--;

      yield {
        array: [...arr],
        active: [j + 1, i],
        pivot: null,
        swapping: true,
        sorted: [...sorted],
        comparing: false,
        description: `Dịch chuyển phần tử sang vị trí ${j + 2}`,
        phase: 'shifted',
        lifted: j + 1,
        liftedValue: key,
      };
    }

    arr[j + 1] = key;
    sorted.push(i);
    const sortedIndices = Array.from({ length: i + 1 }, (_, idx) => idx);

    yield {
      array: [...arr],
      active: [j + 1, j + 1],
      pivot: null,
      swapping: false,
      sorted: sortedIndices,
      comparing: false,
      description: `Chèn ${key} vào vị trí ${j + 1}`,
      phase: 'inserted',
      lifted: null,
      liftedValue: null,
    };
  }

  yield {
    array: [...arr],
    active: [],
    pivot: null,
    swapping: false,
    sorted: arr.map((_, idx) => idx),
    comparing: false,
    description: 'Sắp xếp hoàn tất!',
    phase: 'done',
  };
}

// ========== QUICK SORT ==========
export function* quickSort(inputArr: number[]): Generator<SortStep> {
  const arr = [...inputArr];
  const sorted: number[] = [];

  function* partition(low: number, high: number): Generator<SortStep, number> {
    const pivotVal = arr[high];

    yield {
      array: [...arr],
      active: [high, high],
      pivot: high,
      swapping: false,
      sorted: [...sorted],
      comparing: false,
      description: `Chọn pivot = ${pivotVal} (vị trí ${high})`,
      phase: 'pivot-select',
      partitionLeft: low,
      partitionRight: high,
    };

    let i = low - 1;

    for (let j = low; j < high; j++) {
      yield {
        array: [...arr],
        active: [j, high],
        pivot: high,
        swapping: false,
        sorted: [...sorted],
        comparing: true,
        description: `So sánh ${arr[j]} với pivot ${pivotVal}`,
        phase: 'comparing',
        partitionLeft: low,
        partitionRight: high,
      };

      if (arr[j] < pivotVal) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          yield {
            array: [...arr],
            active: [i, j],
            pivot: high,
            swapping: true,
            sorted: [...sorted],
            comparing: false,
            description: `${arr[j]} < pivot → hoán đổi ${arr[j]} với ${arr[i]}`,
            phase: 'swapping',
            partitionLeft: low,
            partitionRight: high,
          };
        } else {
          yield {
            array: [...arr],
            active: [i, j],
            pivot: high,
            swapping: false,
            sorted: [...sorted],
            comparing: false,
            description: `${arr[i]} < pivot → giữ nguyên bên trái`,
            phase: 'keep-left',
            partitionLeft: low,
            partitionRight: high,
          };
        }
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    sorted.push(i + 1);

    yield {
      array: [...arr],
      active: [i + 1, high],
      pivot: i + 1,
      swapping: true,
      sorted: [...sorted],
      comparing: false,
      description: `Đặt pivot ${pivotVal} vào đúng vị trí ${i + 1}`,
      phase: 'pivot-placed',
      partitionLeft: low,
      partitionRight: high,
    };

    return i + 1;
  }

  function* quickSortHelper(low: number, high: number): Generator<SortStep> {
    if (low < high) {
      const pi: number = yield* partition(low, high);
      yield* quickSortHelper(low, pi - 1);
      yield* quickSortHelper(pi + 1, high);
    } else if (low === high) {
      sorted.push(low);
      yield {
        array: [...arr],
        active: [low, low],
        pivot: null,
        swapping: false,
        sorted: [...sorted],
        comparing: false,
        description: `Phần tử ${arr[low]} đã ở đúng vị trí`,
        phase: 'single-element',
      };
    }
  }

  yield* quickSortHelper(0, arr.length - 1);

  yield {
    array: [...arr],
    active: [],
    pivot: null,
    swapping: false,
    sorted: arr.map((_, idx) => idx),
    comparing: false,
    description: 'Sắp xếp hoàn tất!',
    phase: 'done',
  };
}

// ========== MERGE SORT ==========
export function* mergeSort(inputArr: number[]): Generator<SortStep> {
  const arr = [...inputArr];
  const sorted: number[] = [];
  const subarrays: { arr: number[]; level: number; position: number }[] = [];

  function* mergeSortHelper(
    left: number,
    right: number,
    level: number
  ): Generator<SortStep> {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);

    yield {
      array: [...arr],
      active: [left, right],
      pivot: mid,
      swapping: false,
      sorted: [...sorted],
      comparing: false,
      description: `Chia mảng [${left}..${right}] thành [${left}..${mid}] và [${mid + 1}..${right}]`,
      phase: 'splitting',
      subarrays: [
        { arr: arr.slice(left, mid + 1), level, position: left },
        { arr: arr.slice(mid + 1, right + 1), level, position: mid + 1 },
      ],
    };

    yield* mergeSortHelper(left, mid, level + 1);
    yield* mergeSortHelper(mid + 1, right, level + 1);
    yield* merge(left, mid, right, level);
  }

  function* merge(
    left: number,
    mid: number,
    right: number,
    level: number
  ): Generator<SortStep> {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    yield {
      array: [...arr],
      active: [left, right],
      pivot: mid,
      swapping: false,
      sorted: [...sorted],
      comparing: false,
      description: `Gộp [${leftArr.join(',')}] và [${rightArr.join(',')}]`,
      phase: 'merging',
      subarrays: [
        { arr: [...leftArr], level, position: left },
        { arr: [...rightArr], level, position: mid + 1 },
      ],
    };

    let i = 0,
      j = 0,
      k = left;

    while (i < leftArr.length && j < rightArr.length) {
      yield {
        array: [...arr],
        active: [left + i, mid + 1 + j],
        pivot: null,
        swapping: false,
        sorted: [...sorted],
        comparing: true,
        description: `So sánh ${leftArr[i]} và ${rightArr[j]}`,
        phase: 'merge-compare',
      };

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        yield {
          array: [...arr],
          active: [k, k],
          pivot: null,
          swapping: true,
          sorted: [...sorted],
          comparing: false,
          description: `Chọn ${leftArr[i]} (từ mảng trái) đặt vào vị trí ${k}`,
          phase: 'merge-place',
        };
        i++;
      } else {
        arr[k] = rightArr[j];
        yield {
          array: [...arr],
          active: [k, k],
          pivot: null,
          swapping: true,
          sorted: [...sorted],
          comparing: false,
          description: `Chọn ${rightArr[j]} (từ mảng phải) đặt vào vị trí ${k}`,
          phase: 'merge-place',
        };
        j++;
      }
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      yield {
        array: [...arr],
        active: [k, k],
        pivot: null,
        swapping: true,
        sorted: [...sorted],
        comparing: false,
        description: `Đặt ${leftArr[i]} còn lại vào vị trí ${k}`,
        phase: 'merge-remaining',
      };
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      yield {
        array: [...arr],
        active: [k, k],
        pivot: null,
        swapping: true,
        sorted: [...sorted],
        comparing: false,
        description: `Đặt ${rightArr[j]} còn lại vào vị trí ${k}`,
        phase: 'merge-remaining',
      };
      j++;
      k++;
    }

    // After merge, if the whole array is sorted
    if (left === 0 && right === arr.length - 1) {
      for (let idx = left; idx <= right; idx++) {
        sorted.push(idx);
      }
    }

    yield {
      array: [...arr],
      active: [left, right],
      pivot: null,
      swapping: false,
      sorted: [...sorted],
      comparing: false,
      description: `Gộp xong: [${arr.slice(left, right + 1).join(', ')}]`,
      phase: 'merge-done',
    };
  }

  yield* mergeSortHelper(0, arr.length - 1, 0);

  yield {
    array: [...arr],
    active: [],
    pivot: null,
    swapping: false,
    sorted: arr.map((_, idx) => idx),
    comparing: false,
    description: 'Sắp xếp hoàn tất!',
    phase: 'done',
  };
}

// Algorithm registry
export const algorithms = {
  bubble: { name: 'Bubble Sort', generator: bubbleSort, description: 'Sắp xếp nổi bọt' },
  selection: { name: 'Selection Sort', generator: selectionSort, description: 'Sắp xếp chọn' },
  insertion: { name: 'Insertion Sort', generator: insertionSort, description: 'Sắp xếp chèn' },
  quick: { name: 'Quick Sort', generator: quickSort, description: 'Sắp xếp nhanh' },
  merge: { name: 'Merge Sort', generator: mergeSort, description: 'Sắp xếp trộn' },
} as const;

export type AlgorithmKey = keyof typeof algorithms;
