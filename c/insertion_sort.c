#include "student.h"

void insertion_sort(Student arr[], int n, int order) {
    for (int i = 1; i < n; i++) {
        Student key = arr[i];
        int j = i - 1;
        
        while (j >= 0) {
            int should_shift = 0;
            
            if (order == 0) { // Ascending
                should_shift = arr[j].marks > key.marks;
            } else { // Descending
                should_shift = arr[j].marks < key.marks;
            }
            
            if (should_shift) {
                arr[j + 1] = arr[j];
                j--;
            } else {
                break;
            }
        }
        arr[j + 1] = key;
    }
}