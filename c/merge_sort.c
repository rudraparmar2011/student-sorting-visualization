#include "student.h"
#include <stdlib.h>
#include <string.h>

void merge(Student arr[], int l, int m, int r, int order) {
    int i, j, k;
    int n1 = m - l + 1;
    int n2 = r - m;

    Student* L = (Student*)malloc(n1 * sizeof(Student));
    Student* R = (Student*)malloc(n2 * sizeof(Student));

    for (i = 0; i < n1; i++)
        L[i] = arr[l + i];
    for (j = 0; j < n2; j++)
        R[j] = arr[m + 1 + j];

    i = 0;
    j = 0;
    k = l;

    while (i < n1 && j < n2) {
        int take_left = 0;
        
        if (order == 0) { // Ascending
            take_left = L[i].marks <= R[j].marks;
        } else { // Descending
            take_left = L[i].marks >= R[j].marks;
        }
        
        if (take_left) {
            arr[k] = L[i];
            i++;
        } else {
            arr[k] = R[j];
            j++;
        }
        k++;
    }

    while (i < n1) {
        arr[k] = L[i];
        i++;
        k++;
    }

    while (j < n2) {
        arr[k] = R[j];
        j++;
        k++;
    }

    free(L);
    free(R);
}

void merge_sort_helper(Student arr[], int l, int r, int order) {
    if (l < r) {
        int m = l + (r - l) / 2;
        merge_sort_helper(arr, l, m, order);
        merge_sort_helper(arr, m + 1, r, order);
        merge(arr, l, m, r, order);
    }
}

void merge_sort(Student arr[], int n, int order) {
    merge_sort_helper(arr, 0, n - 1, order);
}