#include "student.h"

void selection_sort(Student arr[], int n, int order) {
    for (int i = 0; i < n - 1; i++) {
        int extreme_index = i;
        
        for (int j = i + 1; j < n; j++) {
            int should_update = 0;
            
            if (order == 0) { // Ascending
                should_update = arr[j].marks < arr[extreme_index].marks;
            } else { // Descending
                should_update = arr[j].marks > arr[extreme_index].marks;
            }
            
            if (should_update) {
                extreme_index = j;
            }
        }
        
        if (extreme_index != i) {
            // Swap students
            Student temp = arr[i];
            arr[i] = arr[extreme_index];
            arr[extreme_index] = temp;
        }
    }
}