#ifndef STUDENT_H
#define STUDENT_H

#define MAX_NAME_LENGTH 50

typedef struct {
    char name[MAX_NAME_LENGTH];
    int marks;
} Student;

// Function prototypes for sorting algorithms
void bubble_sort(Student arr[], int n, int order);
void selection_sort(Student arr[], int n, int order);
void insertion_sort(Student arr[], int n, int order);
void merge_sort(Student arr[], int n, int order);
void quick_sort(Student arr[], int n, int order);

#endif