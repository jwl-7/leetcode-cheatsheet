from heapq import heappop, heappush


def prim_mst(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:
    graph = [[] for _ in range(n)]

    for w, u, v in edges:
        graph[u].append((w, u, v))
        graph[v].append((w, v, u))

    mst = []
    seen = {0}
    heap = []

    for edge in graph[0]:
        heappush(heap, edge)

    while heap:
        w, u, v = heappop(heap)

        if v in seen:
            continue

        seen.add(v)
        mst.append((w, u, v))

        for edge in graph[v]:
            if edge[2] not in seen:
                heappush(heap, edge)

    return mst
