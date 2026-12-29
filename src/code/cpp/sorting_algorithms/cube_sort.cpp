#include <vector>
#include <algorithm>

using namespace std;


void CubeSort(vector<int>& arr, int processors) {
    int n = arr.size();
    vector<vector<int>> subarrays;
    int subarray_size = (n + processors - 1) / processors;

    for (int i = 0; i < processors; ++i) {
        int start = min(i * subarray_size, n);
        int end = min(start + subarray_size, n);
        vector<int> subarray(arr.begin() + start, arr.begin() + end);
        sort(subarray.begin(), subarray.end());
        subarrays.push_back(subarray);
    }

    for (int step = 0; step < processors; ++step) {
        for (int i = step % 2; i < processors - 1; i += 2) {
            vector<int> merged = subarrays[i];
            merged.insert(merged.end(), subarrays[i + 1].begin(), subarrays[i + 1].end());
            sort(merged.begin(), merged.end());
            int split = subarrays[i].size();
            subarrays[i].assign(merged.begin(), merged.begin() + split);
            subarrays[i + 1].assign(merged.begin() + split, merged.end());
        }
    }

    arr.clear();
    for (auto& subarray : subarrays) {
        arr.insert(arr.end(), subarray.begin(), subarray.end());
    }
}
