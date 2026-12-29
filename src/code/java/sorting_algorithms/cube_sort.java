import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;


public static void cubeSort(int[] arr, int processors) {
    int n = arr.length;
    List<int[]> subarrays = new ArrayList<>();
    int subarraySize = (n + processors - 1) / processors;

    for (int i = 0; i < processors; i++) {
        int start = Math.min(i * subarraySize, n);
        int end = Math.min(start + subarraySize, n);
        int[] subarray = Arrays.copyOfRange(arr, start, end);
        Arrays.sort(subarray);
        subarrays.add(subarray);
    }

    for (int step = 0; step < processors; step++) {
        for (int i = step % 2; i < processors - 1; i += 2) {
            int[] left = subarrays.get(i);
            int[] right = subarrays.get(i + 1);
            int[] merged = merge(left, right);
            System.arraycopy(merged, 0, left, 0, left.length);
            System.arraycopy(merged, left.length, right, 0, right.length);
        }
    }

    int index = 0;

    for (int[] subarray : subarrays) {
        for (int num : subarray) {
            arr[index++] = num;
        }
    }
}

public static int[] merge(int[] arr1, int[] arr2) {
    int[] merged = new int[arr1.length + arr2.length];
    int i = 0, j = 0, k = 0;

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            merged[k++] = arr1[i++];
        } else {
            merged[k++] = arr2[j++];
        }
    }

    while (i < arr1.length) {
        merged[k++] = arr1[i++];
    }

    while (j < arr2.length) {
        merged[k++] = arr2[j++];
    }

    return merged;
}
