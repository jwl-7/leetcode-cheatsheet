---@param n integer
---@param edges { [1]: number, [2]: integer, [3]: integer }[]
---@return table[]
function prim_mst(n, edges)
    local graph = {}
    for i = 1, n do graph[i] = {} end

    for _, edge in ipairs(edges) do
        local w, u, v = edge[1], edge[2], edge[3]
        table.insert(graph[u], {w, u, v})
        table.insert(graph[v], {w, v, u})
    end

    local mst = {}
    local seen = {[1] = true}
    local heap = MinHeap()
    for _, edge in ipairs(graph[1]) do heap:push(edge) end

    while #heap > 0 do
        local edge = heap:pop()
        local node = edge[3]

        if not seen[node] then
            seen[node] = true
            table.insert(mst, edge)

            for _, next_edge in ipairs(graph[node]) do
                if not seen[next_edge[3]] then
                    heap:push(next_edge)
                end
            end
        end
    end

    return mst
end
