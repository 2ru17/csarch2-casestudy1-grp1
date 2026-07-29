**CSARCH2 Simulation Project: Machine 6 Specifications & Guidelines**

**General Guidelines**

* **Application Platform:** The project must be a web-based application with a Graphical User Interface (GUI).


* **Programming Languages:** You can use any programming language of your choice.


* **Application Repository:** You must use GitHub to store the source code and analysis write-up. Ensure the repository is set to public or that the instructor is granted access.



**Machine 6 Specific Configuration**

* **Architecture Comparison:** You are required to simulate and compare **Fully Associative (FA) + LRU** versus **Fully Associative (FA) + MRU**.



**System Parameters (Inputs)**

* **Block Size:** Parameterized. Minimum of 2 words, with no strict maximum, though 16 words or more is recommended. It must be a power of 2.


* **Number of Cache Blocks:** Parameterized. Minimum of 4 blocks, with no strict maximum, though 16 blocks or more is recommended. It must be a power of 2.


* **Main Memory Size:** Fixed exactly at 1024 blocks.


* **Read Policy:** Parameterized, allowing a choice between Non-load-through OR Load-through.



**Test Cases Requirements**
*(Note: Let n be the total number of cache blocks)*

* **Sequential Sequence:** Access up to 2n cache blocks, and repeat the sequence two times.


* *Example (if n = 4):* 0,1,2,3,4,5,6,7, 0,1,2,3,4,5,6,7.




* **Mid-repeat Blocks:** Start at block 0 to n-1, then repeat the sequence up to 2n-1 twice. Afterward, reverse the sequence pattern.


* *Example (if n = 4):* 0,1,2,3, 0,1,2,3,4,5,6,7, 0,1,2,3,4,5,6,7, 3,2,1,0, 7,6,5,4,3,2,1,0, 7,6,5,4,3,2,1,0.




* **Random Sequence:** Generate a random sequence of 64 block accesses. The block indices must be within the 0 to 1023 range.



**Required GUI Outputs**

* **System Outputs:**
* A visual snapshot of the cache memory state.


* A toggle or option to view either a step-by-step animated trace or just the final memory snapshot.


* A text log detailing the cache memory trace. This is required regardless of whether the step-by-step or final snapshot is chosen.




* **Statistical Outputs:**
* 1. Total memory access count.




* 2. Cache hit count.




* 3. Cache miss count.




* 4. Cache hit rate.




* 5. Cache miss rate.




* 6. Average Memory Access Time.




* 7. Total memory access time.







**Required Project Deliverables**
*(All to be stored in the GitHub repository)*

* **Source Code:** Complete and well-commented source code.


* **Deployment Link:** Include the live website deployment link in the "About" or "Website" section of the GitHub repository.


* **Screenshots:** Capture the program output for all possible test cases covering the specifications, including normal cases, special cases, edge cases, and different inputs.


* **Video Walkthrough:** A 5 to 8-minute video demonstrating the system on YouTube. Include the link in the GitHub README.md. Ensure both the repo and video are accessible. The video must prove the program functions correctly and show all test cases covering the specifications.


* **Analysis Write-up (README.md):** A detailed analysis of the three test cases, including a comparison of the two cache operations (LRU vs. MRU) for your specific machine. You must also ensure you specify the full specifications and parameters of your cache simulation system here.


* **Project Demo:** A live project demo may be required if needed, conducted either face-to-face or via Zoom.
