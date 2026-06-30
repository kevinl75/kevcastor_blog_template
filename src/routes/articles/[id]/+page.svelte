<script>
  import { goto } from '$app/navigation';
  import { POSTS, BODIES } from '$lib/data/posts.js';
  import { CAT_COLORS } from '$lib/theme.js';
  import ReadingBar from '$lib/components/ReadingBar.svelte';

  let { data } = $props();

  const post = $derived(POSTS.find(p => p.id === data.id) || POSTS[0]);
  const body = $derived(BODIES[post.id] || []);
  const dotColor = $derived(CAT_COLORS[post.cat] || 'var(--accent)');
  const related = $derived(POSTS.filter(p => p.id !== post.id).slice(0, 2));
</script>

<ReadingBar />

<!-- Back link + meta -->
<div class="header-block">
  <button class="back" onclick={() => goto('/')}>← All the articles</button>

  <div class="meta-row">
    <span class="meta-cat">
      <span class="dot" style="background:{dotColor}"></span>
      {post.cat}
    </span>
    <span class="sep">•</span>
    <span class="meta-date">{post.dateLabel}</span>
    <span class="sep">•</span>
    <span class="meta-read">{post.read} min</span>
  </div>

  <h1>{post.title}</h1>
  <p class="excerpt">{post.excerpt}</p>

  <div class="author-row">
    <div class="author-avatar">
      <img src="/uploads/your-logo.jpeg" alt="Your Logo" />
    </div>
    <div>
      <div class="author-name">Your name</div>
      <div class="author-role">Lorem ipsum</div>
    </div>
  </div>
</div>

<!-- Cover image placeholder -->
<div class="cover">
  <div class="cover-grain"></div>
  <span class="cover-label">// Cover illustration</span>
</div>

<!-- Article body -->
<div class="body">
  {#each body as block}
    {#if block.t === 'h2'}
      <h2>{block.x}</h2>
    {:else if block.t === 'p'}
      <p>{block.x}</p>
    {:else if block.t === 'code'}
      <pre><code>{block.x}</code></pre>
    {:else if block.t === 'quote'}
      <blockquote>{block.x}</blockquote>
    {:else if block.t === 'ul'}
      <ul>
        {#each block.items as item}
          <li>{item}</li>
        {/each}
      </ul>
    {/if}
  {/each}

  <!-- Tags -->
  <div class="tags">
    {#each post.tags as tag}
      <span class="tag">#{tag}</span>
    {/each}
  </div>

  <!-- Author card -->
  <div class="author-card">
    <div class="author-card-avatar">
      <img src="/uploads/your-logo.jpeg" alt="Your Logo" />
    </div>
    <div>
      <div class="author-card-name">Your name</div>
      <p class="author-card-bio">
        Lorem ipsum dolor sit amet sit. Suscipit invidunt minim dolore. Tincidunt et exerci clita.
      </p>
      <div class="author-card-links">
        <a href="/" class="author-link">GitHub</a>
        <a href="/" class="author-link">LinkedIn</a>
        <button class="author-link" onclick={() => goto('/about')}>More about me</button>
      </div>
    </div>
  </div>
</div>

<!-- Related articles -->
<div class="related-section">
  <div class="related-header">
    <span class="related-label">More articles</span>
    <span class="related-rule"></span>
  </div>
  <div class="related-grid">
    {#each related as rel}
      {@const relDot = CAT_COLORS[rel.cat] || 'var(--accent)'}
      <a href="/articles/{rel.id}" class="related-card">
        <span class="meta-cat">
          <span class="dot" style="background:{relDot}"></span>
          {rel.cat}
        </span>
        <h3>{rel.title}</h3>
        <span class="related-read">{rel.read} min</span>
      </a>
    {/each}
  </div>
</div>

<style>
  .header-block {
    max-width: 760px;
    margin: 0 auto 30px;
  }
  .back {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--muted);
    cursor: pointer;
    text-decoration: none;
    background: none;
    border: none;
    padding: 0;
    transition: color .15s;
  }
  .back:hover { color: var(--accent); }
  .meta-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 22px 0 16px;
    flex-wrap: wrap;
  }
  .meta-cat {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 3px;
    flex: none;
    display: inline-block;
  }
  .sep { color: var(--line); }
  .meta-date {
    font-family: var(--font-mono);
    font-size: 11.5px;
    color: var(--muted);
  }
  .meta-read {
    font-family: var(--font-mono);
    font-size: 11.5px;
    color: var(--accent);
    font-weight: 700;
  }
  h1 {
    margin: 0 0 16px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 40px;
    line-height: 1.06;
    letter-spacing: -.025em;
    color: var(--ink);
    text-wrap: balance;
  }
  .excerpt {
    margin: 0;
    font-family: var(--font-body);
    font-size: 19px;
    line-height: 1.55;
    color: var(--muted);
  }
  .author-row {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-top: 24px;
    padding-top: 22px;
    border-top: 1px solid var(--line);
  }
  .author-avatar {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    overflow: hidden;
    border: 1px solid var(--line);
    background: #fff;
    flex: none;
  }
  .author-avatar img, .author-card-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 47%;
  }
  .author-name {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 14px;
    color: var(--ink);
  }
  .author-role {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--muted);
    margin-top: 2px;
  }

  .cover {
    max-width: 1000px;
    margin: 0 auto 36px;
    height: 330px;
    border-radius: var(--radius);
    overflow: hidden;
    position: relative;
    background: var(--hero-bg);
    border: 1px solid var(--line);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cover-grain {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(135deg, var(--hero-grain) 0 1px, transparent 1px 12px);
  }
  .cover-label {
    position: relative;
    font-family: var(--font-mono);
    color: var(--muted);
    font-size: 12px;
    letter-spacing: .12em;
    background: var(--surface);
    padding: 6px 12px;
    border-radius: 7px;
    border: 1px solid var(--line);
  }

  .body {
    max-width: 720px;
    margin: 0 auto;
  }
  .body h2 {
    margin: 34px 0 14px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 25px;
    line-height: 1.2;
    letter-spacing: -.015em;
    color: var(--pine);
  }
  .body p {
    margin: 0 0 20px;
    font-family: var(--font-body);
    font-size: 18px;
    line-height: 1.72;
    color: var(--ink);
  }
  .body pre {
    margin: 0 0 22px;
    background: #1b1f17;
    color: #E8E2D2;
    border: 1px solid #2c3324;
    border-radius: 12px;
    padding: 18px 20px;
    overflow-x: auto;
    font-family: var(--font-mono);
    font-size: 13px;
    line-height: 1.6;
  }
  .body blockquote {
    margin: 0 0 22px;
    padding: 6px 0 6px 20px;
    border-left: 3px solid var(--accent);
    font-family: var(--font-body);
    font-style: italic;
    font-size: 20px;
    line-height: 1.5;
    color: var(--muted);
  }
  .body ul {
    margin: 0 0 22px;
    padding-left: 22px;
    font-family: var(--font-body);
    font-size: 18px;
    line-height: 1.6;
    color: var(--ink);
  }
  .body li { margin-bottom: 9px; }

  .tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin: 26px 0 0;
    padding-top: 24px;
    border-top: 1px solid var(--line);
  }
  .tag {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--muted);
    background: var(--chip-bg);
    border: 1px solid var(--line);
    padding: 4px 10px;
    border-radius: 7px;
  }

  .author-card {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    margin-top: 26px;
    padding: 22px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }
  .author-card-avatar {
    width: 54px;
    height: 54px;
    border-radius: 50%;
    overflow: hidden;
    border: 1px solid var(--line);
    background: #fff;
    flex: none;
  }
  .author-card-name {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 16px;
    color: var(--ink);
  }
  .author-card-bio {
    margin: 6px 0 10px;
    font-family: var(--font-body);
    font-size: 14.5px;
    line-height: 1.5;
    color: var(--muted);
  }
  .author-card-links {
    display: flex;
    gap: 14px;
    font-family: var(--font-display);
    font-size: 13px;
  }
  .author-link {
    color: var(--accent);
    text-decoration: none;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
    font-family: var(--font-display);
    font-size: 13px;
    transition: opacity .15s;
  }
  .author-link:hover { opacity: .75; }

  .related-section {
    max-width: 1000px;
    margin: 48px auto 0;
  }
  .related-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }
  .related-label {
    font-family: var(--font-mono);
    font-size: 11.5px;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 700;
    white-space: nowrap;
  }
  .related-rule {
    height: 1px;
    flex: 1;
    background: var(--line);
  }
  .related-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
  }
  a.related-card { text-decoration: none; color: inherit; }
  .related-card {
    display: flex;
    flex-direction: column;
    gap: 11px;
    padding: 22px 23px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    cursor: pointer;
    transition: transform .18s ease;
  }
  .related-card:hover { transform: translateY(-3px); }
  .related-card h3 {
    margin: 0;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 19px;
    line-height: 1.18;
    color: var(--ink);
  }
  .related-read {
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--accent);
    font-weight: 700;
  }
</style>
