// Deep content keyed by card title. code: python template, lc: [name, slug] practice (LeetCode), quiz: [question, [options], correctIndex, why], viz: visualizer id
const L=(s)=>s.map(([n,slug])=>[n,"https://leetcode.com/problems/"+slug+"/"]);
window.LESSONS={
"Hashing & Prefix Sums":{viz:"prefix",code:`# Count subarrays with sum == k
def subarray_sum(nums, k):
    seen = {0: 1}          # prefix sum -> how many times seen
    pre = ans = 0
    for x in nums:
        pre += x
        ans += seen.get(pre - k, 0)   # earlier prefix that makes window sum k
        seen[pre] = seen.get(pre, 0) + 1
    return ans`,lc:L([["Two Sum","two-sum"],["Subarray Sum Equals K","subarray-sum-equals-k"],["Group Anagrams","group-anagrams"],["Longest Consecutive Sequence","longest-consecutive-sequence"],["Product of Array Except Self","product-of-array-except-self"],["Continuous Subarray Sum","continuous-subarray-sum"]]),
quiz:[["Why can't sliding window solve 'subarray sum = k' with negative numbers?",["It's too slow","Shrinking the window may not reduce the sum","Hash maps don't support negatives","It needs sorting"],1,"With negatives the window sum is not monotonic, so shrinking doesn't reliably move you toward k."],["What must seen{} start with?",["{}","{0:1}","{k:1}","{0:0}"],1,"A prefix equal to k itself means the subarray from index 0 counts."]]},
"Two Pointers":{viz:"twoptr",code:`# Pair with target sum in a sorted array
def two_sum_sorted(a, target):
    l, r = 0, len(a) - 1
    while l < r:
        s = a[l] + a[r]
        if s == target: return [l, r]
        if s < target: l += 1      # need bigger -> move left up
        else: r -= 1               # need smaller -> move right down
    return []

# 3Sum: sort, fix i, two-pointer the rest, skip duplicates
def three_sum(a):
    a.sort(); out = []
    for i in range(len(a)):
        if i and a[i] == a[i-1]: continue
        l, r = i + 1, len(a) - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s < 0: l += 1
            elif s > 0: r -= 1
            else:
                out.append([a[i], a[l], a[r]]); l += 1
                while l < r and a[l] == a[l-1]: l += 1
    return out`,lc:L([["Two Sum II","two-sum-ii-input-array-is-sorted"],["3Sum","3sum"],["Container With Most Water","container-with-most-water"],["Trapping Rain Water","trapping-rain-water"],["Sort Colors","sort-colors"],["Valid Palindrome","valid-palindrome"]]),
quiz:[["In Container With Most Water, which pointer moves?",["The taller one","The shorter one","Both","Random"],1,"Area is limited by the shorter wall; moving the taller one can never help."]]},
"Sliding Window":{viz:"window",code:`# Longest substring without repeating characters
def longest_unique(s):
    last = {}; l = best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1          # shrink past the duplicate
        last[ch] = r
        best = max(best, r - l + 1)
    return best

# Generic variable window
def window(a, ok):
    l = 0; state = init()
    for r in range(len(a)):
        add(state, a[r])
        while not ok(state):
            remove(state, a[l]); l += 1
        update_answer(l, r)`,lc:L([["Longest Substring Without Repeating","longest-substring-without-repeating-characters"],["Minimum Window Substring","minimum-window-substring"],["Permutation in String","permutation-in-string"],["Longest Repeating Character Replacement","longest-repeating-character-replacement"],["Max Consecutive Ones III","max-consecutive-ones-iii"],["Subarrays with K Different Integers","subarrays-with-k-different-integers"]]),
quiz:[["'Exactly K distinct' is best solved as:",["One window","atMost(K) − atMost(K−1)","DP","Sorting"],1,"Exactly is not monotonic, but atMost is."]]},
"Binary Search":{viz:"bsearch",code:`# First index where ok(x) is True (ok is False...False True...True)
def first_true(lo, hi, ok):
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid): hi = mid
        else: lo = mid + 1
    return lo

# Answer-space: Koko eating bananas
import math
def min_speed(piles, h):
    return first_true(1, max(piles),
        lambda k: sum(math.ceil(p / k) for p in piles) <= h)`,lc:L([["Binary Search","binary-search"],["Search in Rotated Sorted Array","search-in-rotated-sorted-array"],["Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array"],["Koko Eating Bananas","koko-eating-bananas"],["Capacity To Ship Packages","capacity-to-ship-packages-within-d-days"],["Median of Two Sorted Arrays","median-of-two-sorted-arrays"]]),
quiz:[["Answer-space binary search needs:",["Sorted input","A monotonic feasibility check","A hash map","Unique values"],1,"If speed k works, every k' > k works — that monotonicity is all you need."]]},
"Intervals & Sweep Line":{code:`def merge(iv):
    iv.sort()
    out = [iv[0]]
    for s, e in iv[1:]:
        if s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)
        else: out.append([s, e])
    return out

import heapq
def min_rooms(iv):            # Meeting Rooms II
    iv.sort(); ends = []
    for s, e in iv:
        if ends and ends[0] <= s: heapq.heapreplace(ends, e)
        else: heapq.heappush(ends, e)
    return len(ends)`,lc:L([["Merge Intervals","merge-intervals"],["Insert Interval","insert-interval"],["Non-overlapping Intervals","non-overlapping-intervals"],["Meeting Rooms II","meeting-rooms-ii"],["Minimum Arrows","minimum-number-of-arrows-to-burst-balloons"],["Car Pooling","car-pooling"]]),
quiz:[["Non-overlapping Intervals (min removals): sort by?",["Start","End","Length","Nothing"],1,"Keeping the interval that ends earliest leaves the most room — classic greedy."]]},
"Monotonic Stack":{viz:"mstack",code:`# Next greater element to the right (index distance)
def daily_temperatures(t):
    ans = [0] * len(t); st = []      # stack of indices, temps decreasing
    for i, x in enumerate(t):
        while st and t[st[-1]] < x:
            j = st.pop(); ans[j] = i - j
        st.append(i)
    return ans

def largest_rectangle(h):
    h = h + [0]; st = []; best = 0
    for i, x in enumerate(h):
        while st and h[st[-1]] >= x:
            height = h[st.pop()]
            width = i if not st else i - st[-1] - 1
            best = max(best, height * width)
        st.append(i)
    return best`,lc:L([["Daily Temperatures","daily-temperatures"],["Next Greater Element II","next-greater-element-ii"],["Largest Rectangle in Histogram","largest-rectangle-in-histogram"],["Valid Parentheses","valid-parentheses"],["Remove K Digits","remove-k-digits"],["Sum of Subarray Minimums","sum-of-subarray-minimums"]]),
quiz:[["Total time of a monotonic stack pass is O(n) because:",["Stack is small","Each index is pushed and popped at most once","Input is sorted","It uses recursion"],1,"Amortized: n pushes + at most n pops."]]},
"Deque & Monotonic Queue":{code:`from collections import deque
def max_sliding_window(a, k):
    dq = deque(); out = []          # indices, values decreasing
    for i, x in enumerate(a):
        while dq and a[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if dq[0] <= i - k: dq.popleft()
        if i >= k - 1: out.append(a[dq[0]])
    return out`,lc:L([["Sliding Window Maximum","sliding-window-maximum"],["Shortest Subarray with Sum at Least K","shortest-subarray-with-sum-at-least-k"],["Jump Game VI","jump-game-vi"]]),quiz:[]},
"Linked Lists":{code:`def reverse(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev

def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast: slow, fast = slow.next, fast.next
            return slow
    return None`,lc:L([["Reverse Linked List","reverse-linked-list"],["Merge Two Sorted Lists","merge-two-sorted-lists"],["Linked List Cycle II","linked-list-cycle-ii"],["Reorder List","reorder-list"],["Reverse Nodes in k-Group","reverse-nodes-in-k-group"],["LRU Cache","lru-cache"],["Merge k Sorted Lists","merge-k-sorted-lists"]]),
quiz:[["Why does resetting slow to head find the cycle start?",["Magic","Distance head→start equals meet→start (mod cycle)","Fast stops","Lists are sorted"],1,"2(a+b)=a+b+kc ⇒ a = kc−b."]]},
"Trees (DFS/BFS/BST)":{code:`def max_path_sum(root):
    best = float('-inf')
    def gain(n):               # best path going DOWN from n
        nonlocal best
        if not n: return 0
        l, r = max(gain(n.left), 0), max(gain(n.right), 0)
        best = max(best, n.val + l + r)   # path THROUGH n
        return n.val + max(l, r)
    gain(root); return best

def is_bst(n, lo=float('-inf'), hi=float('inf')):
    return not n or (lo < n.val < hi and is_bst(n.left, lo, n.val) and is_bst(n.right, n.val, hi))

def lca(root, p, q):
    if not root or root in (p, q): return root
    l, r = lca(root.left, p, q), lca(root.right, p, q)
    return root if l and r else l or r`,lc:L([["Max Depth","maximum-depth-of-binary-tree"],["Validate BST","validate-binary-search-tree"],["LCA of Binary Tree","lowest-common-ancestor-of-a-binary-tree"],["Binary Tree Max Path Sum","binary-tree-maximum-path-sum"],["Level Order Traversal","binary-tree-level-order-traversal"],["Serialize and Deserialize","serialize-and-deserialize-binary-tree"],["Kth Smallest in BST","kth-smallest-element-in-a-bst"]]),
quiz:[["Max path sum returns what to the parent?",["Path through node","Best single downward branch","Sum of subtree","Height"],1,"A parent can only extend one branch, so return node + max(l,r)."]]},
"Heaps / Top-K":{code:`import heapq
def top_k(nums, k):
    h = []
    for x in nums:
        heapq.heappush(h, x)
        if len(h) > k: heapq.heappop(h)   # drop smallest
    return h

class MedianFinder:
    def __init__(self): self.lo, self.hi = [], []   # lo = max-heap (negated)
    def add(self, x):
        heapq.heappush(self.lo, -x)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo): heapq.heappush(self.lo, -heapq.heappop(self.hi))
    def median(self):
        return -self.lo[0] if len(self.lo) > len(self.hi) else (-self.lo[0] + self.hi[0]) / 2`,lc:L([["Kth Largest Element","kth-largest-element-in-an-array"],["Top K Frequent Elements","top-k-frequent-elements"],["Find Median from Data Stream","find-median-from-data-stream"],["Task Scheduler","task-scheduler"],["K Closest Points","k-closest-points-to-origin"]]),
quiz:[["Top-K largest of n items uses a ___ of size k",["Max-heap","Min-heap","Stack","Sorted list"],1,"The min-heap's top is the weakest of the current best k — evict it."]]},
"Graphs: BFS/DFS":{viz:"bfs",code:`from collections import deque
def islands(grid):
    R, C, n = len(grid), len(grid[0]), 0
    for i in range(R):
        for j in range(C):
            if grid[i][j] == '1':
                n += 1; q = deque([(i, j)]); grid[i][j] = '0'
                while q:
                    x, y = q.popleft()
                    for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
                        a, b = x+dx, y+dy
                        if 0<=a<R and 0<=b<C and grid[a][b]=='1':
                            grid[a][b] = '0'; q.append((a, b))   # mark on enqueue
    return n`,lc:L([["Number of Islands","number-of-islands"],["Rotting Oranges","rotting-oranges"],["Clone Graph","clone-graph"],["Pacific Atlantic Water Flow","pacific-atlantic-water-flow"],["Word Ladder","word-ladder"],["Surrounded Regions","surrounded-regions"]]),
quiz:[["Shortest path in an unweighted grid:",["DFS","BFS","Dijkstra required","Union-Find"],1,"BFS explores by distance layers."]]},
"Topo Sort · Dijkstra · Union-Find · MST":{code:`from collections import deque, defaultdict
import heapq
def topo(n, edges):                    # Kahn
    g = defaultdict(list); indeg = [0]*n
    for a, b in edges: g[a].append(b); indeg[b] += 1
    q = deque(i for i in range(n) if indeg[i] == 0); order = []
    while q:
        u = q.popleft(); order.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order if len(order) == n else []   # [] => cycle

def dijkstra(g, src):                  # g[u] = [(v, w)]
    dist = {src: 0}; pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue       # stale
        for v, w in g[u]:
            if d + w < dist.get(v, float('inf')):
                dist[v] = d + w; heapq.heappush(pq, (d + w, v))
    return dist

class DSU:
    def __init__(s, n): s.p = list(range(n)); s.r = [0]*n
    def find(s, x):
        while s.p[x] != x: s.p[x] = s.p[s.p[x]]; x = s.p[x]
        return x
    def union(s, a, b):
        a, b = s.find(a), s.find(b)
        if a == b: return False
        if s.r[a] < s.r[b]: a, b = b, a
        s.p[b] = a; s.r[a] += s.r[a] == s.r[b]; return True`,lc:L([["Course Schedule II","course-schedule-ii"],["Network Delay Time","network-delay-time"],["Cheapest Flights Within K Stops","cheapest-flights-within-k-stops"],["Redundant Connection","redundant-connection"],["Min Cost to Connect All Points","min-cost-to-connect-all-points"],["Alien Dictionary","alien-dictionary"]]),
quiz:[["Dijkstra breaks with:",["Cycles","Negative edge weights","Undirected graphs","Large graphs"],1,"A finalized node could later get cheaper via a negative edge."]]},
"Backtracking":{code:`def subsets(a):
    out = []
    def go(i, path):
        out.append(path[:])
        for j in range(i, len(a)):
            if j > i and a[j] == a[j-1]: continue   # dedupe (a sorted)
            path.append(a[j]); go(j + 1, path); path.pop()
    a.sort(); go(0, []); return out

def permute(a):
    out, used = [], [False]*len(a)
    def go(path):
        if len(path) == len(a): out.append(path[:]); return
        for i, x in enumerate(a):
            if not used[i]:
                used[i] = True; path.append(x); go(path); path.pop(); used[i] = False
    go([]); return out`,lc:L([["Subsets II","subsets-ii"],["Permutations","permutations"],["Combination Sum","combination-sum"],["Word Search","word-search"],["N-Queens","n-queens"],["Palindrome Partitioning","palindrome-partitioning"]]),quiz:[]},
"Greedy":{code:`def can_jump(a):
    reach = 0
    for i, x in enumerate(a):
        if i > reach: return False
        reach = max(reach, i + x)
    return True

def gas_station(gas, cost):
    if sum(gas) < sum(cost): return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0: start, tank = i + 1, 0
    return start`,lc:L([["Jump Game","jump-game"],["Jump Game II","jump-game-ii"],["Gas Station","gas-station"],["Partition Labels","partition-labels"],["Hand of Straights","hand-of-straights"]]),quiz:[]},
"Dynamic Programming":{viz:"dp",code:`# Coin change (min coins) — unbounded knapsack
def coin_change(coins, amt):
    dp = [0] + [float('inf')] * amt
    for x in range(1, amt + 1):
        for c in coins:
            if c <= x: dp[x] = min(dp[x], dp[x - c] + 1)
    return dp[amt] if dp[amt] != float('inf') else -1

# Edit distance
def edit(a, b):
    m, n = len(a), len(b)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0] = i
    for j in range(n+1): dp[0][j] = j
    for i in range(1, m+1):
        for j in range(1, n+1):
            dp[i][j] = dp[i-1][j-1] if a[i-1] == b[j-1] else 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[m][n]

# LIS in O(n log n)
import bisect
def lis(a):
    tails = []
    for x in a:
        i = bisect.bisect_left(tails, x)
        tails[i:i+1] = [x]
    return len(tails)`,lc:L([["Climbing Stairs","climbing-stairs"],["House Robber","house-robber"],["Coin Change","coin-change"],["Longest Increasing Subsequence","longest-increasing-subsequence"],["Longest Common Subsequence","longest-common-subsequence"],["Edit Distance","edit-distance"],["Partition Equal Subset Sum","partition-equal-subset-sum"],["Word Break","word-break"]]),
quiz:[["0/1 knapsack with a 1D array loops capacity:",["Forward","Backward","Either","Twice"],1,"Backward so each item is used at most once."]]},
"Advanced DP":{code:`# Burst balloons — interval DP: k is the LAST balloon burst in (l, r)
def max_coins(a):
    a = [1] + a + [1]; n = len(a)
    dp = [[0]*n for _ in range(n)]
    for length in range(2, n):
        for l in range(n - length):
            r = l + length
            for k in range(l+1, r):
                dp[l][r] = max(dp[l][r], dp[l][k] + dp[k][r] + a[l]*a[k]*a[r])
    return dp[0][n-1]`,lc:L([["Burst Balloons","burst-balloons"],["House Robber III","house-robber-iii"],["Partition to K Equal Sum Subsets","partition-to-k-equal-sum-subsets"],["Minimum Cost to Cut a Stick","minimum-cost-to-cut-a-stick"]]),quiz:[]},
"Bit Manipulation":{code:`def single(a):           # every number twice except one
    x = 0
    for v in a: x ^= v
    return x
def count_bits(n):        # dp: i has bits of i>>1 plus last bit
    r = [0]*(n+1)
    for i in range(1, n+1): r[i] = r[i >> 1] + (i & 1)
    return r
is_pow2 = lambda n: n > 0 and n & (n - 1) == 0`,lc:L([["Single Number","single-number"],["Counting Bits","counting-bits"],["Missing Number","missing-number"],["Sum of Two Integers","sum-of-two-integers"]]),quiz:[]},
"Tries & String Algorithms":{code:`class Trie:
    def __init__(self): self.root = {}
    def insert(self, w):
        n = self.root
        for c in w: n = n.setdefault(c, {})
        n['$'] = True
    def search(self, w, prefix=False):
        n = self.root
        for c in w:
            if c not in n: return False
            n = n[c]
        return prefix or '$' in n

def kmp_lps(p):
    lps, k = [0]*len(p), 0
    for i in range(1, len(p)):
        while k and p[i] != p[k]: k = lps[k-1]
        if p[i] == p[k]: k += 1
        lps[i] = k
    return lps`,lc:L([["Implement Trie","implement-trie-prefix-tree"],["Design Add and Search Words","design-add-and-search-words-data-structure"],["Word Search II","word-search-ii"],["Find the Index of First Occurrence","find-the-index-of-the-first-occurrence-in-a-string"]]),quiz:[]},
// ----- System design: diagrams (boxes joined by arrows, rows = layers)
"The Design Framework":{diagram:[["Requirements"],["Estimates","API"],["High-level design"],["Data model","Deep dive ×2"],["Bottlenecks & trade-offs"]]},
"Caching":{diagram:[["Client"],["CDN"],["App servers"],["Redis (cache-aside)"],["Primary DB","Read replicas"]],code:`def get_user(id):
    v = redis.get(f"user:{id}")
    if v: return v                       # hit
    with lock(f"lock:user:{id}"):        # stampede protection
        v = redis.get(f"user:{id}")
        if v: return v
        v = db.query(id)
        redis.set(f"user:{id}", v, ex=300 + random.randint(0, 60))   # jittered TTL
    return v
# On write: update DB, then DELETE the cache key (not set) to avoid races.`},
"Rate Limiting & Backpressure":{diagram:[["Client"],["API Gateway"],["Rate limiter","Redis counters"],["Service"]],code:`-- Redis token bucket (Lua, atomic)
local tokens = tonumber(redis.call('HGET', KEYS[1], 't') or ARGV[1])
local ts = tonumber(redis.call('HGET', KEYS[1], 'ts') or ARGV[3])
tokens = math.min(ARGV[1], tokens + (ARGV[3] - ts) * ARGV[2])   -- capacity, refill/s, now
if tokens < 1 then return 0 end
redis.call('HSET', KEYS[1], 't', tokens - 1, 'ts', ARGV[3])
redis.call('EXPIRE', KEYS[1], 60)
return 1`},
"Design: URL Shortener":{diagram:[["Client"],["LB"],["Write API","Redirect API"],["ID gen (base62)","Redis cache"],["KV store (code→url)","Kafka → Analytics"]],code:`ALPHA = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
def base62(n):
    s = ""
    while n: n, r = divmod(n, 62); s = ALPHA[r] + s
    return s or "0"`},
"Design: Chat / WhatsApp":{diagram:[["Mobile clients"],["WS gateways","Session service (user→gateway)"],["Message service"],["Cassandra (by chat_id)","Kafka"],["Push notifications","Delivery/read receipts"]]},
"Design: News Feed":{diagram:[["Client"],["Feed API"],["Post service","Fan-out workers"],["Feed cache (Redis lists)","Celebrity posts (pull)"],["Ranking"]]},
"Design: Notification System":{diagram:[["Producers"],["Notification API (validate, prefs, dedupe)"],["Queue: email","Queue: SMS","Queue: push"],["Workers + retries"],["Providers","DLQ","Status DB"]]},
"Design: Ticket / Hotel Booking":{diagram:[["Users"],["Waiting room"],["Booking service"],["Seat hold (TTL)","Payment"],["SQL (unique seat, version)"]],code:`-- Optimistic lock: only one booking wins
UPDATE seats SET status='HELD', held_by=:user, hold_until=now()+interval '10 min', version=version+1
WHERE show_id=:show AND seat_no=:seat AND status='FREE' AND version=:v;
-- rows affected = 0  => someone else got it`},
"Design: Ride Hailing":{diagram:[["Rider app","Driver app"],["Gateway"],["Location service (geo index)","Matching"],["Trip service (state machine)"],["Payments","Pricing/Surge"]]},
"Design: Video Streaming / File Storage":{diagram:[["Uploader"],["Pre-signed upload → Object store"],["Transcode queue → workers"],["HLS renditions"],["CDN → Viewers"]]},
"Design: Payments & E-commerce Orders":{diagram:[["Checkout"],["Order service"],["Payment service (idempotency key)"],["PSP","Webhooks"],["Ledger (double-entry)","Outbox → Kafka"]]},
"Queues & Kafka":{diagram:[["Producers"],["Topic: partition 0","partition 1","partition 2"],["Consumer group A"],["Idempotent handler","DLQ"]]},
// ----- AI
"RAG (Retrieval-Augmented Generation)":{diagram:[["Docs"],["Parse → Chunk → Embed"],["Vector DB","BM25 index"],["Hybrid retrieve → Rerank"],["Prompt + context → LLM → Answer with citations"]],code:`def answer(q):
    q2 = llm(f"Rewrite as a search query: {q}")
    hits = rrf(vector.search(embed(q2), k=20), bm25.search(q2, k=20))   # reciprocal rank fusion
    top = reranker.rank(q, hits)[:6]
    ctx = "\\n\\n".join(f"[{i}] {h.text}" for i, h in enumerate(top))
    return llm(f"Answer only from the sources. Cite [n]. Say 'not found' if missing.\\n{ctx}\\n\\nQ: {q}")`,
quiz:[["Most common real-world RAG failure:",["Model too small","Bad parsing/chunking","Vector DB choice","Temperature"],1,"If the right passage isn't retrieved, nothing downstream can fix it."],["Hybrid search helps because:",["It is cheaper","Keywords catch exact terms (IDs, names) embeddings miss","It removes reranking","It avoids chunking"],1,"Dense = meaning, sparse = exact tokens; you need both."]]},
"Agents, Tools & MCP":{diagram:[["User goal"],["LLM planner"],["Tool call (JSON schema)"],["Tool / MCP server"],["Observation → loop (max steps, budget)"]],code:`def agent(goal, tools, max_steps=8):
    msgs = [{"role": "user", "content": goal}]
    for _ in range(max_steps):
        r = llm(msgs, tools=[t.schema for t in tools])
        if not r.tool_calls: return r.text
        for c in r.tool_calls:
            t = tools_by_name[c.name]
            if t.dangerous and not human_approves(c): out = "denied by user"
            else: out = t.run(**validate(c.args, t.schema))
            msgs.append({"role": "tool", "id": c.id, "content": truncate(out)})
    return "Stopped: step limit"`},
"Evaluation":{code:`# Minimal eval harness
cases = load_jsonl("golden.jsonl")       # {q, expected, must_cite}
scores = []
for c in cases:
    out, docs = rag(c["q"])
    scores.append({
      "recall@k": any(d.id in c["must_cite"] for d in docs),
      "faithful": judge(f"Is every claim in ANSWER supported by SOURCES? yes/no", out, docs),
      "correct": judge(f"Does ANSWER match EXPECTED?", out, c["expected"]),
    })
print(mean(scores))   # run in CI; fail build on regression`},
"LLM Foundations":{quiz:[["KV cache speeds up:",["Training","Generating each next token","Tokenization","Embedding search"],1,"Past keys/values are reused so each new token only computes its own."],["Temperature 0 means:",["Random","Always the most likely token (greedy)","No output","Longer answers"],1,"Greedy decoding; small variance can still come from hardware nondeterminism."]]},
// ----- Backend
"Transactions & Isolation":{quiz:[["Write skew is prevented by:",["Read Committed","Repeatable Read in Postgres","Serializable","Indexes"],2,"Snapshot isolation lets two txns read the same state and write disjoint rows."]]},
"SQL Must-knows":{code:`-- Top 3 salaries per department
SELECT * FROM (
  SELECT e.*, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) r
  FROM emp e) t
WHERE r <= 3;

-- Running total
SELECT day, amount, SUM(amount) OVER (ORDER BY day) AS running FROM sales;`},
"Concurrency":{code:`import threading
class BoundedQueue:
    def __init__(self, cap):
        self.q, self.cap = [], cap
        self.cv = threading.Condition()
    def put(self, x):
        with self.cv:
            while len(self.q) == self.cap: self.cv.wait()
            self.q.append(x); self.cv.notify_all()
    def get(self):
        with self.cv:
            while not self.q: self.cv.wait()
            x = self.q.pop(0); self.cv.notify_all(); return x`}
};
