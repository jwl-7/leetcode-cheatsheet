import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;


public List<int[]> primMST(int n, List<int[]> edges) {
    List<List<int[]>> graph = new ArrayList<>();

    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }

    for (int[] edge : edges) {
        int w = edge[0];
        int u = edge[1];
        int v = edge[2];
        graph.get(u).add(new int[]{w, u, v});
        graph.get(v).add(new int[]{w, v, u});
    }

    List<int[]> mst = new ArrayList<>();
    boolean[] seen = new boolean[n];
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(edge -> edge[0]));

    seen[0] = true;
    pq.addAll(graph.get(0));

    while (!pq.isEmpty()) {
        int[] edge = pq.poll();
        int node = edge[2];

        if (seen[node]) {
            continue;
        }

        seen[node] = true;
        mst.add(edge);

        for (int[] next : graph.get(node)) {
            if (!seen[next[2]]) {
                pq.offer(next);
            }
        }
    }

    return mst;
}
