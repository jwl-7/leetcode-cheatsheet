def cube_sort(arr, processors)
  n             = arr.size
  subarrays     = []
  subarray_size = (n + processors - 1) / processors

  (0...processors).each do |i|
    subarray = arr[i * subarray_size, subarray_size] || []
    subarrays << subarray
  end

  subarrays.each(&:sort!)

  (0...processors).each do |step|
    (step % 2...processors - 1).step(2) do |i|
      merged = (subarrays[i] + subarrays[i + 1]).sort
      subarrays[i] = merged.take(subarray_size)
      subarrays[i + 1] = merged.drop(subarray_size)
    end
  end

  arr.replace(subarrays.flatten)
end
