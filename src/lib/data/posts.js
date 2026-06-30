export const POSTS = [
  {
    id: 'a1', cat: 'Dev', featured: true,
    title: 'Building a distributed cache with Redis and Go',
    excerpt: "Why a simple map[string] is no longer enough, and how to lay the foundations of a resilient cache without over-engineering.",
    tags: ['Go', 'Redis', 'Backend'], read: 8, dateLabel: 'June 9, 2026'
  },
  {
    id: 'a2', cat: 'Cloud',
    title: "I migrated my homelab to Kubernetes (and survived)",
    excerpt: 'Three weekends, two fried Raspberry Pis, and a cluster that finally stands on its own. The honest recap.',
    tags: ['Kubernetes', 'Homelab', 'DevOps'], read: 12, dateLabel: 'June 4, 2026'
  },
  {
    id: 'a3', cat: 'IA',
    title: 'Understanding embeddings without a single formula',
    excerpt: "A visual intuition for what 'turning text into vectors' really means, to unlock semantic search.",
    tags: ['IA', 'LLM', 'Embeddings'], read: 6, dateLabel: 'May 28, 2026'
  },
  {
    id: 'a4', cat: 'Cloud',
    title: 'Terraform: structuring your modules without the tears',
    excerpt: "A structure that holds up as the project grows, with the conventions I wish I'd known earlier.",
    tags: ['Terraform', 'IaC', 'AWS'], read: 10, dateLabel: 'May 21, 2026'
  },
  {
    id: 'a5', cat: 'IA',
    title: "RAG in production: the pitfalls nobody warned me about",
    excerpt: "Chunking, re-ranking, hallucinations… the road from a working demo to a reliable system is longer than you'd think.",
    tags: ['IA', 'RAG', 'LLM'], read: 9, dateLabel: 'May 15, 2026'
  },
  {
    id: 'a6', cat: 'Dev',
    title: 'The Repository pattern in Go: actually useful?',
    excerpt: "Saving abstraction or pointless layer? I make the call after using it across three very different projects.",
    tags: ['Go', 'Architecture'], read: 7, dateLabel: 'May 8, 2026'
  }
];

export const BODIES = {
  a1: [
    { t: 'p', x: "In the beginning, your cache is a map. A good old map[string] tucked behind a mutex. And honestly, for a long time, that's more than enough." },
    { t: 'h2', x: 'The day the map stops being enough' },
    { t: 'p', x: "The problem creeps in quietly: you scale your service to multiple instances. Each instance has its own map, so its own cache. The result: every other user hits fresh data, the next hits stale data. The cache becomes a source of inconsistency instead of an optimization." },
    { t: 'code', x: "// The classic trap: a local cache, per instance\nvar mu sync.RWMutex\nvar cache = map[string][]byte{}\n\nfunc Get(key string) ([]byte, bool) {\n    mu.RLock()\n    defer mu.RUnlock()\n    v, ok := cache[key]\n    return v, ok\n}" },
    { t: 'h2', x: 'Centralizing without rewriting everything' },
    { t: 'p', x: "The idea isn't to throw away your code, but to slide Redis behind the same interface. You keep Get and Set, you just swap the implementation. The rest of the application doesn't see a thing." },
    { t: 'ul', items: ["A single source of truth, shared across all instances.", "Expiration (TTL) handled by Redis, not by a homemade cleanup goroutine.", "The ability to invalidate a key from anywhere."] },
    { t: 'quote', x: "A good cache goes unnoticed. A bad cache wakes you up at 3am." },
    { t: 'p', x: "The rule I hold myself to now: as long as the cache is local, I treat it as an implementation detail. The moment it affects what the user sees, it earns Redis and a real TTL." }
  ],
  a2: [
    { t: 'p', x: "It all started with a sentence I should never have said: 'how hard can it be to set up a cluster at home?'" },
    { t: 'h2', x: 'Why make life harder than it needs to be' },
    { t: 'p', x: "My homelab was running just fine with Docker Compose. But I wanted to understand Kubernetes from the inside, not through a tutorial. And nothing replaces breaking your own prod on a Sunday night." },
    { t: 'h2', x: "What got fried (sometimes literally)" },
    { t: 'p', x: "Two Raspberry Pis didn't survive my enthusiasm and a slightly underpowered supply. Networking was the real final boss: MetalLB, ingress, internal DNS… each layer had its own way of saying no." },
    { t: 'ul', items: ["k3s over k8s: for a homelab, the lighter footprint changes everything.", "Everything in Git from day one, or you'll lose track of what you tinkered with.", "Back up etcd BEFORE trying something sketchy, not after."] },
    { t: 'quote', x: "A homemade cluster isn't a project. It's a pet you have to take care of." },
    { t: 'p', x: "Would I recommend it? For learning, without hesitation. For hosting anything critical at home… let's just say I kept a good old server on standby, just in case." }
  ],
  a3: [
    { t: 'p', x: "'Turning text into vectors.' The phrase sounds like an incantation. In reality, the idea is surprisingly simple, and you can understand it without a single formula." },
    { t: 'h2', x: 'A word, a set of coordinates' },
    { t: 'p', x: "Imagine a huge map. Every word has a position on it. 'King' and 'queen' are neighbors, 'king' and 'banana' are on opposite sides of the world. An embedding is exactly that: a text's coordinates on this map." },
    { t: 'h2', x: "Similarity is just an angle" },
    { t: 'p', x: "To find out whether two texts are alike, you don't measure the distance, you measure the angle between their two arrows. Two texts pointing in the same direction are talking about the same thing. That's the famous cosine similarity." },
    { t: 'code', x: "import numpy as np\n\ndef cosine(a, b):\n    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))\n\n# close to 1  -> same topic\n# close to 0  -> unrelated" },
    { t: 'quote', x: "Semantic search isn't about searching for words. It's about searching for meaning pointing in the same direction." }
  ],
  a4: [
    { t: 'p', x: "At first, your Terraform fits in one file. Then three. Then you copy-paste a block 'just this once.' And one morning, tweaking a variable wakes up a resource on the other side of the project." },
    { t: 'h2', x: 'One module = one responsibility' },
    { t: 'p', x: "The rule that saved me: a module does one thing and does it well. Networking doesn't know about the database. The app module consumes outputs, it doesn't guess anything." },
    { t: 'code', x: "module \"network\" {\n  source = \"./modules/network\"\n  cidr   = var.vpc_cidr\n}\n\nmodule \"app\" {\n  source     = \"./modules/app\"\n  subnet_ids = module.network.private_subnets\n}" },
    { t: 'ul', items: ["Explicit inputs, explicit outputs: no hidden magic.", "One environment = one folder, not one giant copy-paste.", "Remote, locked state from day one."] },
    { t: 'p', x: "It feels rigid at first. But the day you need to duplicate a whole environment in one afternoon, you'll thank your past self." }
  ],
  a5: [
    { t: 'p', x: "Everyone nails the RAG demo. A reliable system in production, far fewer do. In between lies a series of pitfalls that nobody bothered to warn me about." },
    { t: 'h2', x: 'Chunking, the unloved step' },
    { t: 'p', x: "We spend hours on the model and thirty seconds on splitting up the documents. Mistake. Bad chunking, and you retrieve sentence fragments with no context. The best LLM in the world won't save a bad split." },
    { t: 'h2', x: 'Re-ranking changes everything' },
    { t: 'p', x: "Retrieving the twenty closest passages is only half the job. Re-ranking them with a dedicated model before feeding them to the LLM is often the most cost-effective quality jump in the whole pipeline." },
    { t: 'ul', items: ["Measure retrieval relevance BEFORE blaming the LLM.", "Keep the sources: no citation, no trust.", "An honest 'I don't know' beats a confident hallucination."] },
    { t: 'quote', x: "A RAG system in production isn't a smart model. It's honest plumbing." }
  ],
  a6: [
    { t: 'p', x: "The Repository pattern is a bit of an endless debate in Go. A saving grace for some, pointless ceremony for others. After using it in three very different projects, my take is more nuanced." },
    { t: 'h2', x: "The case for it" },
    { t: 'p', x: "Isolating data access behind an interface means you can test your business logic without a database. And the day you switch engines, or add a cache, nothing leaks into the rest of the code." },
    { t: 'h2', x: 'When it becomes noise' },
    { t: 'p', x: "On a small CRUD service, wrapping every query in an interface with a single implementation just adds a layer for the sake of it. You pay for the abstraction without ever collecting the dividends." },
    { t: 'quote', x: "An abstraction has to earn its place. As long as it has only one implementation and one caller, it's just one more layer of indirection." },
    { t: 'p', x: "My rule today: I only introduce the Repository the day I have a real second reason — a hard-to-test case, a cache, a second backend. Before that, I accept the coupling." }
  ]
};
