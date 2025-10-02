#include "student.h"

int partition(Student arr[], int low, int high, int order) {
    int pivot = arr[high].marks;
    int i = (low - 1);

    for (int j = low; j <= high - 1; j++) {
        int should_swap = 0;
        
        if (order == 0) { // Ascending
            should_swap = arr[j].marks <= pivot;
        } else { // Descending
            should_swap = arr[j].marks >= pivot;
        }
        
        if (should_swap) {
            i++;
            Student temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    
    Student temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return (i + 1);
}

void quick_sort_helper(Student arr[], int low, int high, int order) {
    if (low < high) {
        int pi = partition(arr, low, high, order);
        quick_sort_helper(arr, low, pi - 1, order);
        quick_sort_helper(arr, pi + 1, high, order);
    }
}

void quick_sort(Student arr[], int n, int order) {
    quick_sort_helper(arr, 0, n - 1, order);
}