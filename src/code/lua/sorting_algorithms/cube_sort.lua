function cube_sort(arr, processors)
    local n = #arr
    local subarrays = {}
    local subarray_size = math.ceil(n / processors)

    for i = 0, processors - 1 do
        local sub = {}
        for j = 1, subarray_size do
            table.insert(sub, arr[i * subarray_size + j])
        end
        table.sort(sub)
        table.insert(subarrays, sub)
    end

    for step = 0, processors - 1 do
        for i = step % 2 + 1, processors - 1, 2 do
            local merged = {}
            for _, v in ipairs(subarrays[i]) do table.insert(merged, v) end
            for _, v in ipairs(subarrays[i + 1]) do table.insert(merged, v) end
            table.sort(merged)

            local left, right = {}, {}
            for j = 1, math.min(subarray_size, #merged) do table.insert(left, merged[j]) end
            for j = subarray_size + 1, #merged do table.insert(right, merged[j]) end

            subarrays[i] = left
            subarrays[i + 1] = right
        end
    end

    local idx = 1
    for i = 1, processors do
        for j = 1, #subarrays[i] do
            arr[idx] = subarrays[i][j]
            idx = idx + 1
        end
    end
end
