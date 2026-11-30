import type { Project } from "@/types";

/**
 * Case-study content.
 *
 * Every technical statement below is verifiable against the linked repository.
 * Where an outcome has not been measured, `results` is left empty on purpose —
 * the case study renders an explicit "not yet measured" note rather than an
 * invented number.
 *
 * Writing rule for this file: a visitor who is not an engineer should still
 * understand the summary and overview of each project.
 */
export const projects: Project[] = [
  {
    slug: "scale-cart",
    title: "Scale Cart",
    summary:
      "A working online store built to learn system design hands-on. It runs on three servers behind a load balancer, serves busy pages from a Redis cache, and never sells the same last item twice.",
    category: "System Design · Full-Stack",
    capabilities: [
      "Load balancing",
      "Redis caching",
      "ACID transactions",
      "Bloom filter",
      "Cursor pagination",
      "Rate limiting",
    ],
    primaryStack: ["Node.js", "Express", "MongoDB", "Redis", "Nginx", "React"],
    stack: [
      { group: "Frontend", items: ["React 19", "React Router", "Vite", "TypeScript"] },
      { group: "API", items: ["Node.js", "Express 5", "Zod validation", "Helmet"] },
      {
        group: "Data",
        items: ["MongoDB", "Mongoose", "Multi-document transactions", "Atlas Search"],
      },
      {
        group: "Shared state",
        items: ["Redis cache", "Redis rate-limit counters", "Redis pub/sub"],
      },
      {
        group: "Infrastructure",
        items: ["Nginx", "systemd", "Let's Encrypt", "Ubuntu server"],
      },
      { group: "AI support", items: ["OpenAI API", "Model Context Protocol (MCP)"] },
    ],
    status: "live",
    year: "2026",
    featured: true,
    overview:
      "Scale Cart is an online store for clothing, shoes, watches and sunglasses. The shop itself is simple on purpose. The interesting part is underneath: I used it to turn each system design concept I studied into real, running code, then tested it under load. Every concept on this page solves a problem a real store would hit as its traffic grows.",
    problem: {
      heading: "Problem",
      body: [
        "Most store tutorials work for one user on one laptop. They break in predictable ways when real traffic arrives: the database receives the same query thousands of times, two buyers grab the last item at once, a double click creates two orders, and one crashed server takes the whole site down.",
        "I wanted to meet each of those problems in a real codebase, not only read about them.",
      ],
    },
    businessContext: {
      heading: "Why it matters",
      body: [
        "For a store, these failures cost real money. Overselling means refunds and unhappy customers. Duplicate orders mean double charges. A slow product page means people leave before they buy.",
        "Each fix in this project maps to one of those risks, so every design choice can be explained in business terms, not only technical ones.",
      ],
    },
    solution: {
      heading: "Solution",
      body: [
        "Three copies of the API run side by side behind Nginx. Nginx sends each request to the least busy copy, so one crash or one deploy never takes the store offline.",
        "Product pages and search results are cached in Redis. When a popular cache entry expires, only one request rebuilds it. The others wait for that answer instead of all hitting the database at once.",
        "Placing an order is one database transaction: check stock, take stock, save the order. Either all of it happens or none of it does. Each order also carries an idempotency key, so a double click or a retry returns the same order instead of creating a second one.",
        "The sign-up form checks whether an email is taken using a Bloom filter in memory first, so most checks never reach the database.",
        "A support chatbot answers questions about orders and products. It reads data only through tools on an MCP server, and it can only ever see the logged-in customer's own orders.",
      ],
    },
    concepts: {
      heading: "System design concepts",
      intro:
        "Every concept below is running in the live store. Each one says what it is in plain words and how Scale Cart uses it.",
      groups: [
        {
          group: "Scaling and availability",
          concepts: [
            {
              name: "Horizontal scaling",
              detail:
                "Run more copies of the server instead of buying a bigger one. Scale Cart runs three API processes, on ports 4001, 4002 and 4003.",
            },
            {
              name: "Load balancing (least connections)",
              detail:
                "Nginx sends each request to the copy with the fewest open requests. This works better than taking turns, because a login costs far more than a cached page.",
            },
            {
              name: "Reverse proxy",
              detail:
                "Nginx is the only public entry point. It serves the React app, forwards API calls, compresses responses and keeps the internal servers hidden.",
            },
            {
              name: "Health checks and failover",
              detail:
                "If a process fails twice in 10 seconds, Nginx skips it for 10 seconds and retries the request on another one.",
            },
            {
              name: "Zero-downtime rolling deploy",
              detail:
                "The deploy script restarts one process at a time and waits for its health check to pass before moving on, so visitors never see an error.",
            },
            {
              name: "Graceful shutdown",
              detail:
                "When a server is stopped, it finishes the requests it already has, then closes its database connections. It gives up after 10 seconds.",
            },
          ],
        },
        {
          group: "Caching and performance",
          concepts: [
            {
              name: "Cache-aside with Redis",
              detail:
                "Look in Redis first. On a miss, read from MongoDB, store the result with an expiry time (TTL), then return it.",
            },
            {
              name: "Cache stampede protection",
              detail:
                "When a busy cache entry expires, the first request rebuilds it and the others wait for that same result. In a load test this turned 291 identical database queries into 1.",
            },
            {
              name: "Versioned cache keys",
              detail:
                "Every product cache key includes a catalog version number. Changing a product bumps the version with one Redis command, and old entries are simply never read again.",
            },
            {
              name: "Fail open",
              detail:
                "If Redis is down or slower than 400 ms, the store reads from MongoDB instead. The cache can make the site faster, but it can never take the site down.",
            },
            {
              name: "Connection pooling",
              detail:
                "Each server keeps up to 10 database connections open and reuses them, instead of opening a new connection for every request.",
            },
            {
              name: "Browser caching",
              detail:
                "Built JavaScript and CSS files have a content hash in their name, so browsers keep them for a year. The main HTML page is always re-checked, so a new deploy shows up at once.",
            },
          ],
        },
        {
          group: "Database design",
          concepts: [
            {
              name: "Compound indexes",
              detail:
                "Every product sort (best selling, newest, price) has a matching index, so the database reads results in order instead of sorting the whole collection.",
            },
            {
              name: "Cursor (keyset) pagination",
              detail:
                "Each page starts right after the last item of the previous page. Page 1 and page 100 cost the same, unlike OFFSET, which reads and throws away every earlier row.",
            },
            {
              name: "Covered queries",
              detail:
                "The \"is this email taken?\" check is answered from the email index alone. The database never loads the full user record.",
            },
            {
              name: "No N+1 queries",
              detail:
                "An order with ten products loads all ten in one query and updates all their stock in one bulk write, instead of one query per product.",
            },
          ],
        },
        {
          group: "Correctness and consistency",
          concepts: [
            {
              name: "ACID transactions",
              detail:
                "Stock, sales count and the order are saved together in one transaction. If any step fails, everything is undone, so stock never disappears without an order.",
            },
            {
              name: "Preventing overselling",
              detail:
                "Stock is only taken if enough is still left at that moment. When two buyers race for the last item, one succeeds and the other sees a clear \"sold out\" message.",
            },
            {
              name: "Idempotency keys",
              detail:
                "Each checkout sends a unique key, protected by a unique index. A double click or a network retry returns the first order instead of creating a second one.",
            },
            {
              name: "Server-side pricing",
              detail:
                "Prices in the browser's cart are only a hint. Totals and shipping are always calculated on the server from the prices in the database.",
            },
          ],
        },
        {
          group: "Probabilistic data structures",
          concepts: [
            {
              name: "Bloom filter",
              detail:
                "A small bit array that answers \"definitely not taken\" or \"maybe taken\". For one million emails at a 1% error rate it needs about 1.2 MB. A \"no\" skips the database; a \"maybe\" is confirmed with one indexed lookup.",
            },
            {
              name: "Pub/sub sync between servers",
              detail:
                "When someone signs up on one server, it announces the new email on a Redis channel, so the other two servers add it to their filters too.",
            },
          ],
        },
        {
          group: "Security and protection",
          concepts: [
            {
              name: "Shared rate limiting",
              detail:
                "Limits such as 10 failed logins per 15 minutes are counted in Redis, so all three servers share one count. With separate counters per server, the real limit would silently become 30.",
            },
            {
              name: "Password hashing with scrypt",
              detail:
                "Passwords are stored as salted, deliberately slow hashes, and compared in constant time so response timing reveals nothing.",
            },
            {
              name: "Access and refresh tokens",
              detail:
                "Access tokens last 15 minutes. Refresh tokens are replaced on every use and can be cancelled on all devices at once.",
            },
            {
              name: "Request limits and timeouts",
              detail:
                "Request bodies are capped in both Node and Nginx, and clients that stay silent are disconnected after 30 seconds.",
            },
          ],
        },
        {
          group: "Search",
          concepts: [
            {
              name: "Full-text search",
              detail:
                "Search runs on an Atlas Search (Lucene) index. It understands word forms (\"jackets\" finds \"jacket\"), synonyms (\"trainers\" finds \"sneakers\"), typos, and suggests results while you type.",
            },
            {
              name: "Relevance ranking",
              detail:
                "Matches in the product name rank above matches in other details, and exact words rank above typo matches. Ties are broken by best sellers.",
            },
          ],
        },
      ],
    },
    architecture: {
      caption:
        "One public entry point, three identical API processes, and shared state in Redis and MongoDB. Any single API process can fail without taking the store down.",
      layers: [
        {
          label: "Client",
          nodes: [
            { title: "React storefront", detail: "Vite build · served by Nginx" },
            { title: "Browser cache", detail: "Hashed assets · 1 year" },
          ],
        },
        {
          label: "Edge",
          nodes: [
            { title: "Nginx", detail: "Reverse proxy · HTTPS · gzip" },
            { title: "Load balancer", detail: "Least connections · failover", accent: true },
          ],
        },
        {
          label: "API",
          nodes: [
            { title: "API :4001", detail: "Express · Bloom filter" },
            { title: "API :4002", detail: "Express · Bloom filter" },
            { title: "API :4003", detail: "Express · Bloom filter" },
          ],
        },
        {
          label: "Shared state",
          nodes: [
            { title: "Redis cache", detail: "Cache-aside · versioned keys", accent: true },
            { title: "Rate-limit counters", detail: "Shared by all servers" },
            { title: "Pub/sub", detail: "Sign-up sync" },
          ],
        },
        {
          label: "Data",
          nodes: [
            { title: "MongoDB", detail: "Transactions · compound indexes" },
            { title: "Atlas Search", detail: "Lucene full-text index" },
          ],
        },
        {
          label: "Support AI",
          nodes: [
            { title: "MCP server", detail: "Order and product tools" },
            { title: "OpenAI model", detail: "Answers using tool calls" },
          ],
        },
      ],
    },
    aiWorkflow: {
      heading: "Support chatbot",
      body: [
        "Customers can ask the chatbot things like \"where is my order?\" or \"show me black boots under $200\". The model never touches the database. It can only ask to call one of four tools on a separate MCP (Model Context Protocol) server: list my orders, get one order, search products, and get one product.",
        "The customer's identity comes from their verified login, never from the chat text. The server fills in the user ID itself, and the model cannot see or change it. So \"show me another customer's orders\" cannot work, however it is phrased.",
        "Each answer has hard limits: at most 5 rounds of tool calls and a 25-second deadline. A confused model cannot loop forever or run up cost.",
      ],
    },
    implementation: {
      heading: "Technical implementation",
      body: [
        "The backend is split by feature: auth, products, search, orders and chat. Each feature has its own routes, service and model, so a change stays in one place.",
        "Startup runs in a fixed order: connect to MongoDB and Redis, create indexes, load the Bloom filters, and only then accept traffic. Starting with an empty filter would wrongly report taken emails as free.",
        "Each API process runs as a systemd service. If it crashes, systemd restarts it within 2 seconds, and each process is capped at 400 MB of memory so one leak cannot take down the machine.",
        "Unit tests cover the Bloom filter, the cache, password hashing and the chatbot. Integration scripts run the full sign-up and order flows against a real database.",
      ],
    },
    challenges: [
      {
        title: "The last item in stock",
        body: "Two buyers can check stock at the same moment and both see one left. A guarded update inside a transaction means only one of them wins. The other's whole order is undone, and they see a clear message instead of a broken checkout.",
      },
      {
        title: "A cache that caused a traffic spike",
        body: "Caching made pages fast until a popular entry expired. Then hundreds of requests missed at the same moment and all ran the same database query. Letting one request load the data while the others wait for it fixed this: one query, and everyone shares the answer.",
      },
      {
        title: "Three servers, one set of rules",
        body: "Moving from one server to three quietly broke anything kept in memory. Rate limits became three times looser, and Bloom filters missed sign-ups made on other servers. Both now coordinate through Redis.",
      },
    ],
    decisions: [
      {
        decision: "Least connections instead of round-robin",
        rationale:
          "Requests differ a lot in cost. A login spends about 100 ms hashing a password, while a cached page takes a few milliseconds. Sending work to the least busy server keeps response times even.",
      },
      {
        decision: "Cursor pagination instead of OFFSET",
        rationale:
          "OFFSET gets slower on every page, because the database reads and discards all earlier rows. Cursor pagination costs the same on page 1 and page 100.",
      },
      {
        decision: "Bump a version instead of deleting cache keys",
        rationale:
          "Finding and deleting thousands of keys is slow and easy to get wrong. One increment makes them all stale at once, and the old entries expire on their own.",
      },
      {
        decision: "Redis is a speed-up, not a requirement",
        rationale:
          "If Redis fails, the store gets slower but stays up. A cache that can take the site down adds risk instead of removing it.",
      },
    ],
    results: [
      { label: "Duplicate DB queries on cache expiry (load test)", value: "291 → 1" },
      { label: "API processes behind the load balancer", value: "3" },
      { label: "Bloom filter size for 1M emails (calculated)", value: "~1.2 MB" },
    ],
    demoUrl: "https://scalecart.duckdns.org",
    githubUrl: "https://github.com/hussainahmad17/System-Design/tree/main/projects/imtiaz_mart",
    images: [],
    note: "Scale Cart is a learning project for system design. The store is live and fully working, but it is a demo shop, not a real business, so no real orders are shipped.",
  },

  {
    slug: "dsa",
    title: "Data Structures & Algorithms",
    summary:
      "38 problems solved in Python and grouped by topic. Many are solved twice: first the simple brute-force way, then the optimal way, with the time and space cost noted beside each.",
    category: "Data Structures & Algorithms",
    capabilities: [
      "Two pointers",
      "Binary search",
      "Hashing",
      "Stacks",
      "Recursion & backtracking",
      "Heaps",
    ],
    primaryStack: ["Python", "Big-O analysis", "LeetCode", "GeeksforGeeks"],
    stack: [
      { group: "Language", items: ["Python"] },
      { group: "Practice sources", items: ["LeetCode", "GeeksforGeeks"] },
      {
        group: "Method",
        items: ["Brute force first", "Then optimal", "Time and space complexity notes"],
      },
    ],
    status: "in-development",
    year: "2026",
    featured: true,
    overview:
      "This repository is my record of learning data structures and algorithms. Each folder holds one problem. I usually write the simple solution first, then improve it, and note how fast each version is and how much memory it uses. Seeing both versions side by side shows exactly why the faster one is faster.",
    problem: {
      heading: "Problem",
      body: [
        "Knowing the name of a data structure is not the same as knowing when to use it. Interview questions and real code both need you to spot the pattern: this needs a hash map, this needs two pointers, this needs backtracking.",
        "The only way to build that instinct is to solve many problems and compare the approaches.",
      ],
    },
    businessContext: {
      heading: "Why it matters",
      body: [
        "The same patterns show up in production code. A hash map turns a slow nested loop into a single pass. Binary search finds one row in a million in about 20 steps instead of a million.",
        "My system design work builds directly on these basics. The Bloom filter and cursor pagination in Scale Cart are the same ideas, applied at a larger scale.",
      ],
    },
    solution: {
      heading: "Approach",
      body: [
        "Start with brute force. It is easy to get right, and it gives a correct answer to test the faster version against.",
        "Find the waste. The slow version usually repeats work, such as checking every pair or searching the whole list again.",
        "Remove the waste with the right tool: a hash map to remember what was already seen, two pointers to replace a nested loop, or binary search on sorted data.",
        "Write down the cost. Each version gets a comment with its time complexity (how the run time grows with input size) and space complexity (how much extra memory it needs).",
      ],
    },
    concepts: {
      heading: "DSA concepts",
      intro:
        "Each concept below has a plain explanation and the problems in the repository that use it.",
      groups: [
        {
          group: "Arrays and two pointers",
          concepts: [
            {
              name: "Two pointers",
              detail:
                "Two indexes move through the array together, replacing a nested loop with one pass. Used in 3Sum (LeetCode 15), Move Zeroes (283), reversing an array, and merging two sorted arrays without duplicates.",
            },
            {
              name: "In-place rotation",
              detail:
                "Rotate an array by k places using three reversals, with no extra array. k is reduced with k % n first, so very large values of k still work.",
            },
            {
              name: "Single-pass tracking",
              detail:
                "Keep a running best while scanning once: largest and second-largest element, max consecutive ones (485), and best time to buy and sell stock (121).",
            },
            {
              name: "Kadane's algorithm",
              detail:
                "Maximum subarray sum (LeetCode 53) in O(n) time and O(1) space: keep a running total and reset it to zero whenever it goes negative.",
            },
          ],
        },
        {
          group: "Binary search",
          concepts: [
            {
              name: "Classic binary search",
              detail:
                "Halve the search range at every step, so the cost is O(log n) instead of O(n). Used for search insert position (LeetCode 35).",
            },
            {
              name: "Lower and upper bounds",
              detail:
                "Find the first and last position of a value, and the floor and ceiling of a target, in a sorted array.",
            },
            {
              name: "Rotated sorted arrays",
              detail:
                "Search a rotated sorted array (LeetCode 33) and find its smallest element, by checking which half is still in order.",
            },
          ],
        },
        {
          group: "Hashing",
          concepts: [
            {
              name: "Hash map lookups",
              detail:
                "Two Sum (LeetCode 1) in one pass: for each number, check whether its partner was already seen. O(n²) becomes O(n).",
            },
            {
              name: "Frequency counting",
              detail: "Count how often each value appears in a dictionary to find the one number that appears only once.",
            },
            {
              name: "From hash map to math",
              detail:
                "Missing number (LeetCode 268) solved three ways: a nested scan, then a hash map, then the formula n(n+1)/2 minus the sum, which needs no extra memory.",
            },
          ],
        },
        {
          group: "Matrices",
          concepts: [
            {
              name: "Rotate image",
              detail:
                "Rotate a matrix 90 degrees in place (LeetCode 48): flip it along its diagonal, then reverse each row. No second matrix is needed.",
            },
            {
              name: "Set matrix zeroes",
              detail:
                "Record which rows and columns contain a zero in a first pass, then clear them in a second pass (LeetCode 73).",
            },
          ],
        },
        {
          group: "Stacks",
          concepts: [
            {
              name: "Min stack",
              detail:
                "Each entry stores its value and the smallest value so far, so reading the minimum is O(1).",
            },
            {
              name: "Asteroid collision",
              detail:
                "A stack holds the asteroids moving right. Each one moving left collides with the top of the stack until one of them is destroyed.",
            },
            {
              name: "Postfix and prefix evaluation",
              detail:
                "Evaluate expressions such as \"2 3 4 * +\" by pushing numbers onto a stack and applying each operator to the top two.",
            },
            {
              name: "Next greater element",
              detail: "For each number, find the first larger number to its right.",
            },
          ],
        },
        {
          group: "Linked lists and heaps",
          concepts: [
            {
              name: "Singly linked list",
              detail:
                "Nodes connected by \"next\" pointers, with insertion at any position, including at the head.",
            },
            {
              name: "Heapify down",
              detail:
                "Restore the max-heap rule by swapping a node with its larger child until it settles. This O(log n) step powers heap sort and priority queues.",
            },
          ],
        },
        {
          group: "Recursion and backtracking",
          concepts: [
            {
              name: "Subsequences",
              detail:
                "Generate every subset with a \"take it or skip it\" choice at each position, giving 2ⁿ results.",
            },
            {
              name: "Pruning",
              detail:
                "Subsequences with a target sum stop exploring as soon as the running sum passes the target, which skips whole branches of work.",
            },
            {
              name: "Valid brackets and binary strings",
              detail:
                "Build only valid strings: add a closing bracket only when it keeps the string balanced, and place a 1 only when the previous digit was 0.",
            },
            {
              name: "Rat in a maze",
              detail:
                "Explore every open path to the exit. Mark each cell as visited on the way in, and unmark it on the way back so other paths can use it.",
            },
            {
              name: "N-Queens",
              detail:
                "Place one queen per column. Three lookup arrays, one for rows and one for each diagonal, make each safety check O(1) instead of scanning the board.",
            },
          ],
        },
      ],
    },
    architecture: {
      caption:
        "How the repository is organised: from array basics, through searching and lookup, to data structures and recursion.",
      layers: [
        {
          label: "Foundations",
          nodes: [
            { title: "Arrays", detail: "Two pointers · rotation · Kadane" },
            { title: "Matrices", detail: "Rotate · set zeroes" },
          ],
        },
        {
          label: "Searching",
          nodes: [
            { title: "Binary search", detail: "Bounds · floor · ceil", accent: true },
            { title: "Rotated arrays", detail: "Search · minimum" },
          ],
        },
        {
          label: "Lookup",
          nodes: [
            { title: "Hash maps", detail: "Two Sum · frequency count" },
            { title: "Math shortcuts", detail: "Missing number" },
          ],
        },
        {
          label: "Structures",
          nodes: [
            { title: "Stack", detail: "Min stack · postfix · collisions" },
            { title: "Linked list", detail: "Insert at position" },
            { title: "Heap", detail: "Heapify down" },
          ],
        },
        {
          label: "Recursion",
          nodes: [
            { title: "Subsequences", detail: "Take or skip" },
            { title: "Backtracking", detail: "N-Queens · rat in a maze", accent: true },
          ],
        },
      ],
    },
    implementation: {
      heading: "How it is organised",
      body: [
        "Every problem lives in its own folder with a single Python file, grouped by topic: arrays, matrices, stacks, linked lists, heaps and recursion.",
        "Where I improved a solution, both versions stay in the file, brute force first, so the change in complexity is easy to see.",
        "Complexity is written as a comment beside the code, for example \"TC is O(n) and SC is O(1)\": time complexity and space complexity.",
      ],
    },
    challenges: [
      {
        title: "Seeing the pattern, not just the problem",
        body: "Two Sum and 3Sum look alike but need different tools: a hash map for one, sorting plus two pointers for the other. Solving them side by side made the difference clear.",
      },
      {
        title: "Recursion that stays small",
        body: "Backtracking tries many paths. Stopping early when a path cannot work, and undoing each choice on the way back, keeps the search both small and correct.",
      },
      {
        title: "Off-by-one errors in binary search",
        body: "Getting the low and high bounds slightly wrong is the most common binary search bug. Working through lower bound, upper bound, floor and ceiling built a template I can rely on.",
      },
    ],
    decisions: [
      {
        decision: "Brute force first, every time",
        rationale:
          "A slow but correct answer proves the problem is understood, and gives something to check the fast version against.",
      },
      {
        decision: "One problem per folder",
        rationale: "Easy to find, easy to review, and progress is visible at a glance, topic by topic.",
      },
      {
        decision: "Python for practice",
        rationale: "Its short syntax keeps the focus on the algorithm rather than on boilerplate.",
      },
    ],
    results: [
      { label: "Problems solved", value: "38" },
      { label: "Topic areas", value: "8" },
      { label: "Language", value: "Python" },
    ],
    demoUrl: null,
    githubUrl: "https://github.com/hussainahmad17/DSA",
    images: [],
    note: "This is a learning repository, shown as a record of progress. It grows as I keep practising.",
  },

  {
    slug: "generative-ai-lab",
    title: "Generative AI Engineering Lab",
    summary:
      "A hands-on lab of the building blocks behind AI agents: step-by-step workflows, smarter document search, vector databases, and making AI models return clean, structured data.",
    category: "Agent & Retrieval Engineering",
    capabilities: [
      "LangGraph workflows",
      "Retriever strategies",
      "Vector store comparison",
      "Structured output",
    ],
    primaryStack: ["Python", "LangGraph", "LangChain", "FAISS", "Chroma", "Pydantic"],
    stack: [
      { group: "Orchestration", items: ["LangGraph", "Sequential / parallel / conditional graphs"] },
      { group: "Composition", items: ["LangChain", "Chains", "Document loaders"] },
      { group: "Retrieval", items: ["Multi-query retriever", "Contextual compression retriever"] },
      { group: "Vector stores", items: ["FAISS", "Chroma", "Embedding models"] },
      { group: "Contracts", items: ["Pydantic", "TypedDict", "Structured output"] },
    ],
    status: "in-development",
    year: "2026",
    featured: true,
    overview:
      "This is a lab, not a product. It holds small, runnable examples of the parts that AI agents are built from: workflows that run steps in order, in parallel or by condition; two ways to find better documents for a question; two vector databases compared side by side; and two ways to make a model return data that code can rely on.",
    problem: {
      heading: "Problem",
      body: [
        "Most published agent code is a single prompt loop. That works in a demo and falls apart in production, because real workflows branch, run steps concurrently, and need to produce output that downstream code can rely on.",
        "The gap is rarely the model. It is control flow, retrieval quality and output contracts — three things that have to be understood at the level of implementation rather than the level of a diagram.",
      ],
    },
    businessContext: {
      heading: "Why this matters",
      body: [
        "When an AI feature underperforms, the cause is usually structural: the wrong chunks were retrieved, a step that should have branched did not, or a free-text response was parsed with a regular expression that broke on the first unusual answer.",
        "Being able to reach for the right primitive — a conditional graph, a multi-query retriever, a schema-constrained response — is what separates diagnosing those failures from guessing at prompt wording.",
      ],
    },
    solution: {
      heading: "What it covers",
      body: [
        "Workflow topology — sequential graphs for pipelines, parallel graphs for independent work that should not run serially, and conditional graphs for routing on state. Each is implemented rather than described.",
        "Retrieval strategies — a multi-query retriever that reformulates a question into several phrasings to widen recall when a user's wording does not match the corpus, and a contextual compression retriever that strips irrelevant passages from retrieved documents before they consume context budget. They fix opposite problems: one raises recall, the other raises precision.",
        "Storage — FAISS and Chroma implemented side by side, with document loaders and embedding models, so the trade-off between an in-process index and a persistent store is a measured choice rather than a default.",
        "Output contracts — Pydantic models and TypedDict schemas that make a model return parseable, validated structures instead of prose that downstream code has to guess at.",
      ],
    },
    architecture: {
      caption:
        "The primitives an agent system is composed from, and where each one sits in the request path.",
      layers: [
        {
          label: "Control flow",
          nodes: [
            { title: "Sequential graph", detail: "Ordered pipeline" },
            { title: "Parallel graph", detail: "Concurrent branches" },
            { title: "Conditional graph", detail: "Routing on state", accent: true },
          ],
        },
        {
          label: "Retrieval",
          nodes: [
            { title: "Multi-query", detail: "Reformulate → widen recall" },
            { title: "Contextual compression", detail: "Prune → raise precision" },
          ],
        },
        {
          label: "Storage",
          nodes: [
            { title: "FAISS", detail: "In-process index" },
            { title: "Chroma", detail: "Persistent store" },
            { title: "Document loaders", detail: "Directory · text" },
          ],
        },
        {
          label: "Model layer",
          nodes: [
            { title: "Chat models", detail: "Hosted + Hugging Face" },
            { title: "Embedding models", detail: "Vectorisation" },
          ],
        },
        {
          label: "Contracts",
          nodes: [
            { title: "Pydantic schema", detail: "Validated structured output", accent: true },
            { title: "TypedDict", detail: "Lightweight shape" },
          ],
        },
      ],
    },
    aiWorkflow: {
      heading: "AI workflow",
      body: [
        "State moves through a graph rather than through a single prompt. Each node owns one transformation, which makes a failing step identifiable instead of a whole prompt being suspect.",
        "Retrieval is treated as a tunable component with its own quality problem, not as a lookup that either works or does not. Recall and precision are addressed by different strategies, deliberately.",
        "Model output crossing into application code passes through a schema. A response that does not validate fails at the boundary rather than propagating a malformed value.",
      ],
    },
    implementation: {
      heading: "Technical implementation",
      body: [
        "Workflow topologies are implemented as LangGraph notebooks so state transitions can be inspected step by step rather than reasoned about from a diagram.",
        "Chains, loaders, models, retrievers, vector stores and structured-output approaches are organised as small standalone modules, each isolating one concept so it can be swapped or compared directly.",
        "Both vector backends are implemented against the same interface, so switching between an in-process index and a persistent store is a configuration change rather than a rewrite.",
      ],
    },
    challenges: [
      {
        title: "Recall and precision pull in opposite directions",
        body: "Widening a query improves the chance of finding the right passage and simultaneously admits more noise. Compressing retrieved documents removes noise and can discard something needed. Having both implemented makes it possible to choose per corpus instead of assuming one setting is universally correct.",
      },
      {
        title: "Free-text output is not an interface",
        body: "Parsing prose is brittle by construction. Schema-constrained output moves the failure from a silent misparse deep in application code to an explicit validation error at the boundary.",
      },
      {
        title: "Serial execution of independent steps",
        body: "Steps with no data dependency between them do not need to run in sequence, and in a latency-sensitive path they must not. Expressing them as parallel branches in the graph makes the independence explicit rather than accidental.",
      },
    ],
    decisions: [
      {
        decision: "Graph-structured workflows over a prompt loop",
        rationale:
          "Explicit state and explicit transitions are debuggable. A loop that hides its control flow inside a prompt is not.",
      },
      {
        decision: "Two retrievers rather than one default",
        rationale:
          "Retrieval failures have distinct causes. Keeping a strategy for each means diagnosing the cause instead of blindly reranking.",
      },
      {
        decision: "Schemas at every model boundary",
        rationale:
          "It converts an entire class of runtime parsing bugs into validation errors that surface immediately.",
      },
    ],
    results: [],
    demoUrl: null,
    githubUrl: "https://github.com/hussainahmad17/Gen-AI",
    images: [],
    note: "Presented as an engineering lab and reference implementation set rather than as a shipped product.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
