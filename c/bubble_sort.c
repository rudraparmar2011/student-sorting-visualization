#include "student.h"

void bubble_sort(Student arr[], int n, int order) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            int should_swap = 0;
            
            if (order == 0) { // Ascending
                should_swap = arr[j].marks > arr[j + 1].marks;
            } else { // Descending
                should_swap = arr[j].marks < arr[j + 1].marks;
            }
            
            if (should_swap) {
                // Swap students
                Student temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}