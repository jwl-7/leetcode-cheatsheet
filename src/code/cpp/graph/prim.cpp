#include <functional>
#include <queue>
#include <tuple>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> prim_mst(int n, vector<tuple<int, int, int>>& edges) {
    using Edge = tuple<int, int, int>;
    vector<vector<Edge>> graph(n);

    for (auto& [w, u, v] : edges) {
        graph[u].push_back({w, u, v});
        graph[v].push_back({w, v, u});
    }

    vector<Edge> mst;
    vector<bool> seen(n, false);
    priority_queue<Edge, vector<Edge>, greater<Edge>> heap;

    seen[0] = true;
    for (auto& edge : graph[0]) {
        heap.push(edge);
    }

    while (!heap.empty()) {
        auto [w, u, v] = heap.top();
        heap.pop();

        if (seen[v]) {
            continue;
        }

        seen[v] = true;
        mst.emplace_back(w, u, v);

        for (auto& edge : graph[v]) {
            if (!seen[get<2>(edge)]) {
                heap.push(edge);
            }
        }
    }

    return mst;
}
