// WebAssembly Simulator - Simulates C functions compiled to WebAssembly

class WasmSimulator {
    constructor() {
        this.comparisons = 0;
        this.swaps = 0;
        this.operations = 0;
        this.startTime = 0;
    }

    resetMetrics() {
        this.comparisons = 0;
        this.swaps = 0;
        this.operations = 0;
        this.startTime = performance.now();
    }

    getMetrics() {
        const endTime = performance.now();
        return {
            time: (endTime - this.startTime).toFixed(2),
            comparisons: this.comparisons,
            swaps: this.swaps,
            operations: this.operations
        };
    }

    // Bubble Sort implementation (simulating C code)
    bubbleSort(students, order) {
        this.resetMetrics();
        const n = students.length;
        const arr = [...students];
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                this.comparisons++;
                this.operations++;
                
                const shouldSwap = order === 'asc' ? 
                    arr[j].marks > arr[j + 1].marks : 
                    arr[j].marks < arr[j + 1].marks;
                
                if (shouldSwap) {
                    // Swap elements
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    this.swaps++;
                }
            }
        }
        
        return arr;
    }

    // Selection Sort implementation (simulating C code)
    selectionSort(students, order) {
        this.resetMetrics();
        const n = students.length;
        const arr = [...students];
        
        for (let i = 0; i < n - 1; i++) {
            let extremeIndex = i;
            
            for (let j = i + 1; j < n; j++) {
                this.comparisons++;
                this.operations++;
                
                const shouldUpdate = order === 'asc' ?
                    arr[j].marks < arr[extremeIndex].marks :
                    arr[j].marks > arr[extremeIndex].marks;
                
                if (shouldUpdate) {
                    extremeIndex = j;
                }
            }
            
            if (extremeIndex !== i) {
                [arr[i], arr[extremeIndex]] = [arr[extremeIndex], arr[i]];
                this.swaps++;
            }
        }
        
        return arr;
    }

    // Insertion Sort implementation (simulating C code)
    insertionSort(students, order) {
        this.resetMetrics();
        const arr = [...students];
        const n = arr.length;
        
        for (let i = 1; i < n; i++) {
            const key = arr[i];
            let j = i - 1;
            
            while (j >= 0) {
                this.comparisons++;
                this.operations++;
                
                const shouldShift = order === 'asc' ?
                    arr[j].marks > key.marks :
                    arr[j].marks < key.marks;
                
                if (shouldShift) {
                    arr[j + 1] = arr[j];
                    this.swaps++;
                    j--;
                } else {
                    break;
                }
            }
            arr[j + 1] = key;
        }
        
        return arr;
    }

    // Merge Sort implementation (simulating C code)
    mergeSort(students, order) {
        this.resetMetrics();
        const arr = [...students];
        
        const merge = (left, right) => {
            let result = [];
            let i = 0, j = 0;
            
            while (i < left.length && j < right.length) {
                this.comparisons++;
                this.operations++;
                
                const shouldTakeLeft = order === 'asc' ?
                    left[i].marks <= right[j].marks :
                    left[i].marks >= right[j].marks;
                
                if (shouldTakeLeft) {
                    result.push(left[i]);
                    i++;
                } else {
                    result.push(right[j]);
                    j++;
                }
            }
            
            return result.concat(left.slice(i)).concat(right.slice(j));
        };
        
        const sort = (array) => {
            if (array.length <= 1) return array;
            
            const mid = Math.floor(array.length / 2);
            const left = sort(array.slice(0, mid));
            const right = sort(array.slice(mid));
            
            return merge(left, right);
        };
        
        return sort(arr);
    }

    // Quick Sort implementation (simulating C code)
    quickSort(students, order) {
        this.resetMetrics();
        const arr = [...students];
        
        const partition = (array, low, high) => {
            const pivot = array[high].marks;
            let i = low - 1;
            
            for (let j = low; j < high; j++) {
                this.comparisons++;
                this.operations++;
                
                const shouldSwap = order === 'asc' ?
                    array[j].marks <= pivot :
                    array[j].marks >= pivot;
                
                if (shouldSwap) {
                    i++;
                    [array[i], array[j]] = [array[j], array[i]];
                    this.swaps++;
                }
            }
            
            [array[i + 1], array[high]] = [array[high], array[i + 1]];
            this.swaps++;
            return i + 1;
        };
        
        const sort = (array, low, high) => {
            if (low < high) {
                const pi = partition(array, low, high);
                sort(array, low, pi - 1);
                sort(array, pi + 1, high);
            }
            return array;
        };
        
        return sort(arr, 0, arr.length - 1);
    }
}

// Create global instance
const wasmSimulator = new WasmSimulator();