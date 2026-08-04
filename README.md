# CSARCH2 Simulation Project: Machine 6

**Group 1**
* **Member 1:** Neil Jr. Gutang
* **Member 2:** Myrvin Quijano
* **Member 3:** Roberta Netanya Tan
* **Member 4:** Winelle Tolentino
* **Member 5:** Allisha Kate Wong

**Deployment Link:** [Website](https://2ru17.github.io/csarch2-casestudy1-grp1/)

**YouTube Walkthrough:** [YouTube Link](https://youtu.be/p3HD6ZNM9sQ)

## Cache Simulation Specifications
* **Machine:** Machine 6
* **Architecture:** Fully Associative (FA)
* **Replacement Policies Compared:** LRU vs. MRU
* **Read Policies Compared:** Non-load-through vs. Load-through
* **Block Size:** 4 words/block
* **Number of Cache Blocks:** 4
* **Main Memory Size:** 1024 blocks
* **Cache Hit Time:** 1 ns
* **Miss Penalty:** 40 ns (auto-calculated as 10 × block size)

## Analysis Write-up

### 1. Sequential Sequence Test Case
*(Access up to 2n cache blocks, repeat twice)*

Generated sequence (16 accesses): `0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7`

#### Non-load-through

**LRU Results:**
* Total Accesses: 16
* Hit Count: 0
* Miss Count: 16
* Hit Rate: 0.00%
* Miss Rate: 100.00%
* AMAT: 41.00 ns
* Total Time: 656.00 ns

**MRU Results:**
* Total Accesses: 16
* Hit Count: 4
* Miss Count: 12
* Hit Rate: 25.00%
* Miss Rate: 75.00%
* AMAT: 31.00 ns
* Total Time: 496.00 ns

![Sequential Test Case Trace Log](src/images/sequential-tracelog.png)
<p align="center"><i>Sequential Test Case Trace Log</i></p>

![Sequential Test Case Statistics](src/images/sequential-stats.png)
<p align="center"><i>Sequential Test Case Statistics</i></p>

#### Load-through

**LRU Results:**
* Total Accesses: 16
* Hit Count: 0
* Miss Count: 16
* Hit Rate: 0.00%
* Miss Rate: 100.00%
* AMAT: 41.00 ns
* Total Time: 640.00 ns

**MRU Results:**
* Total Accesses: 16
* Hit Count: 4
* Miss Count: 12
* Hit Rate: 25.00%
* Miss Rate: 75.00%
* AMAT: 31.00 ns
* Total Time: 484.00 ns

![Sequential Test Case Load-through Trace Log](src/images/sequential-loadthru-tracelog.png)
<p align="center"><i>Sequential Test Case Load-through Trace Log</i></p>

![Sequential Test Case Load-through Statistics](src/images/sequential-loadthru-stats.png)
<p align="center"><i>Sequential Test Case Load-through Statistics</i></p>

**Comparison & Analysis:**

With 8 unique blocks cycling through a 4-block cache, LRU always evicts the oldest block in the cache, and in a strictly increasing linear scan the oldest block is exactly the one the second pass is about to ask for next. Walking through it: once 0-3 fill the cache, access 4 evicts 0, access 5 evicts 1, access 6 evicts 2, and access 7 evicts 3, so by the time the sequence wraps around and re-requests 0, it was evicted four accesses ago. The same thing happens to every other block, producing complete thrashing (0 hits out of 16). MRU behaves the opposite way: it evicts the block just used, so once the cache fills with 0-3, the misses on 4-7 keep evicting the newest arrival rather than the longest-resident block, leaving 0, 1, and 2 untouched the entire time. When the sequence wraps around, those three are still there, giving 4 total hits and a 25% hit rate. Switching to Load-through does not change either policy's hit or miss outcome at all, since which block is evicted and when has nothing to do with how a miss is serviced, only how fast it completes. What does change is total time: LRU drops from 656ns to 640ns, and MRU drops from 496ns to 484ns, since Load-through lets the requested word be forwarded to the CPU as soon as it arrives from memory instead of waiting for the full block to finish loading into the cache first, shaving 1ns off every single miss.

**Key takeaway:** for a strictly sequential pattern whose working set exceeds cache capacity, MRU comes out ahead of LRU, which runs counter to the intuition most students carry in from typical LRU-favoring coursework examples. LRU's core assumption, that a recently used block is likely to be reused soon, is actually wrong for a one-directional scan, since a scan by definition doesn't revisit anything until it cycles all the way through the rest of the working set. MRU's assumption, that the block just touched is safest to sacrifice, happens to align with that behavior instead, which is part of why real-world CPUs sometimes implement scan-resistant policies specifically to avoid this LRU failure mode. Load-through doesn't change which policy wins here, it only scales both results down proportionally to how many misses occurred, meaning MRU still wins on both hit rate and total time regardless of read policy.


### 2. Mid-repeat Blocks Test Case
*(Start 0 to n-1, repeat up to 2n-1 twice, then reverse)*

Trace log tail (final reversal segment, steps 32–40): `..., 0, 7, 6, 5, 4, 3, 2, 1, 0`

#### Non-load-through

**LRU Results:**
* Total Accesses: 40
* Hit Count: 4
* Miss Count: 36
* Hit Rate: 10.00%
* Miss Rate: 90.00%
* AMAT: 37.00 ns
* Total Time: 1480.00 ns

**MRU Results:**
* Total Accesses: 40
* Hit Count: 17
* Miss Count: 23
* Hit Rate: 42.50%
* Miss Rate: 57.50%
* AMAT: 24.00 ns
* Total Time: 960.00 ns

![Mid-Repeat Test Case Trace Log](src/images/midrepeat-tracelog.png)
<p align="center"><i>Mid-Repeat Test Case Trace Log</i></p>

![Mid-Repeat Test Case Statistics](src/images/midrepeat-stats.png)
<p align="center"><i>Mid-Repeat Test Case Statistics</i></p>

#### Load-through

**LRU Results:**
* Total Accesses: 40
* Hit Count: 4
* Miss Count: 36
* Hit Rate: 10.00%
* Miss Rate: 90.00%
* AMAT: 37.00 ns
* Total Time: 1444.00 ns

**MRU Results:**
* Total Accesses: 40
* Hit Count: 17
* Miss Count: 23
* Hit Rate: 42.50%
* Miss Rate: 57.50%
* AMAT: 24.00 ns
* Total Time: 937.00 ns

![Mid-Repeat Test Case Load-through Trace Log](src/images/midrepeat-loadthru-tracelog.png)
<p align="center"><i>Mid-Repeat Test Case Load-through Trace Log</i></p>

![Mid-Repeat Test Case Load-through Statistics](src/images/midrepeat-loadthru-stats.png)
<p align="center"><i>Mid-Repeat Test Case Load-through Statistics</i></p>

**Comparison & Analysis:**

The gap between the two policies widens considerably in the Mid-repeat test case. MRU's 42.5% hit rate is more than four times LRU's 10%, and the total execution time difference (960ns vs. 1480ns under Non-load-through) is the largest of any test in this project. The visible trace log tail makes the mechanism clear: during the final reversal segment (0, 7, 6, 5, 4, 3, 2, 1, 0), MRU hits on blocks 7, 3, 2, and 0, four hits in a nine-access window, while LRU misses on every one of those same accesses. This is the same underlying mechanism from the Sequential test case applied to a reversal instead of a wraparound: MRU's habit of evicting whatever was just used tends to keep older, less-recently-touched blocks deeper in the cache, and when the pattern reverses direction, it's walking straight back into exactly those blocks. LRU has the opposite problem, since it always discards the oldest block first, so by the time the reversal starts asking for those blocks again, LRU has already thrown them away in favor of whatever was most recently accessed, which is now the direction the sequence is moving away from. LRU's small handful of hits likely comes from short-range reuse during the initial repeated sub-sequence, before the reversal exposes its weakness. As with the Sequential test case, Load-through leaves both policies' hit and miss counts completely unchanged (LRU still 4 hits, MRU still 17), and only scales total time down: LRU falls from 1480ns to 1444ns, and MRU falls from 960ns to 937ns, each saving 1ns per miss.

**Key takeaway:** MRU's advantage in the Sequential test wasn't a one-off. It holds, and even grows, whenever the access pattern has directional structure exceeding cache capacity, and reversals are a particularly strong trigger since they double back directly into the blocks MRU has been quietly preserving. This sharpens the broader point that LRU's reputation as the default good policy really only applies to workloads with genuine temporal locality, and a designer defaulting to LRU without profiling the actual access pattern could end up choosing the objectively worse policy. As with the Sequential test, Load-through has no bearing on which policy wins here since it only affects how a miss is serviced, not the replacement decision itself, so MRU's clear advantage carries over unchanged under both read policies.


### 3. Random Sequence Test Case
*(64 random accesses from 0 to 1023)*

Note: since this test case generates a new random sequence on every run, the exact hit and miss counts will vary slightly each time this test is run. The results below reflect one representative run; a different run may show LRU or MRU with 0, 1, or 2 hits instead. This variance is expected and does not indicate an error in the simulator, for the reasoning discussed below.

#### Non-load-through

**LRU Results:**
* Total Accesses: 64
* Hit Count: 1
* Miss Count: 63
* Hit Rate: 1.56%
* Miss Rate: 98.44%
* AMAT: 40.38 ns
* Total Time: 2584.00 ns

**MRU Results:**
* Total Accesses: 64
* Hit Count: 1
* Miss Count: 63
* Hit Rate: 1.56%
* Miss Rate: 98.44%
* AMAT: 40.38 ns
* Total Time: 2584.00 ns

![Random Test Case Trace Log](src/images/random-tracelog.png)
<p align="center"><i>Random Test Case Trace Log</i></p>

![Random Test Case Statistics](src/images/random-stats.png)
<p align="center"><i>Random Test Case Statistics</i></p>

#### Load-through

**LRU Results:**
* Total Accesses: 64
* Hit Count: 0
* Miss Count: 64
* Hit Rate: 0.00%
* Miss Rate: 100.00%
* AMAT: 41.00 ns
* Total Time: 2560.00 ns

**MRU Results:**
* Total Accesses: 64
* Hit Count: 0
* Miss Count: 64
* Hit Rate: 0.00%
* Miss Rate: 100.00%
* AMAT: 41.00 ns
* Total Time: 2560.00 ns

![Random Test Case Load-through Trace Log](src/images/random-loadthru-tracelog.png)
<p align="center"><i>Random Test Case Load-through Trace Log</i></p>

![Random Test Case Load-through Statistics](src/images/random-loadthru-stats.png)
<p align="center"><i>Random Test Case Load-through Statistics</i></p>

**Comparison & Analysis:**

The dramatic gap seen in the Sequential and Mid-repeat test cases fully disappears in this test case. Under Non-load-through, LRU and MRU tied at 1 hit out of 64 accesses each on that particular run; under Load-through, a separate run generated a different random sequence and both policies landed on 0 hits instead. This is expected rather than a coincidence worth flagging, since AMAT and total time are both derived directly from the hit count, so identical hit counts (whether 0 or 1) will always produce identical AMAT and total time downstream, and the two read policies used different random sequences since a new one is generated on every run. With 1024 possible block addresses and only 4 cache slots, roughly 0.4% of the address space is resident in the cache at any moment, so a random access landing on one of those 4 blocks is already unlikely, and even less likely across a short 64-access run with no deliberate repetition, unlike the Sequential and Mid-repeat cases, where repeats were built into the design. Because the expected hit count for both policies sits somewhere around 0 to 1 hits per 64-access run, LRU and MRU landing on the same count, or within one of each other, is the typical outcome rather than the exception, regardless of which read policy is used. As with the other two test cases, Load-through's only structural effect is shaving 1ns off every miss (2560ns here vs. 2624ns for a 0-hit run under Non-load-through), it does not influence which blocks get evicted or how many accesses hit.

**Key takeaway:** this test case confirms that MRU's wins in the Sequential and Mid-repeat cases were entirely a function of exploitable structure in the access pattern (directionality, cyclical repeats), not a general superiority over LRU. Once the workload is unstructured and random, neither algorithm's assumption holds, and both converge to roughly the same near-total-miss performance, with the exact hit counts fluctuating slightly from run to run regardless of read policy. Cache capacity relative to the address space, not the choice of replacement policy or read policy, is what dominates outcomes in this regime.