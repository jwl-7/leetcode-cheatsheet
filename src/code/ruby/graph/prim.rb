require 'priority_queue'

def prim_mst(n, edges)
  graph = Array.new(n) { [] }

  edges.each do |w, u, v|
    graph[u] << [w, u, v]
    graph[v] << [w, v, u]
  end

  mst  = []
  seen = Array.new(n, false)
  heap = PriorityQueue.new

  seen[0] = true
  graph[0].each { |edge| heap[edge] = edge[0] }

  until heap.empty?
    edge, = heap.delete_min
    node = edge[2]
    next if seen[node]

    seen[node] = true
    mst << edge

    graph[node].each do |neighbor_edge|
      heap[neighbor_edge] = neighbor_edge[0] unless seen[neighbor_edge[2]]
    end
  end

  mst
end
