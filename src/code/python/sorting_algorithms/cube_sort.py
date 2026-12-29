def cube_sort(arr: list, processors: int) -> None:
    n = len(arr)
    subarrays = []
    subarray_size = -(-n // processors)

    for i in range(processors):
        subarray = arr[i * subarray_size : (i + 1) * subarray_size]
        subarrays.append(subarray)

    for subarray in subarrays:
        subarray.sort()

    for step in range(processors):
        for i in range(step % 2, processors - 1, 2):
            merged = sorted(subarrays[i] + subarrays[i + 1])
            subarrays[i] = merged[:subarray_size]
            subarrays[i + 1] = merged[subarray_size:]

    arr[:] = [num for subarray in subarrays for num in subarray]
