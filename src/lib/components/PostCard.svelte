<script>
  import { CAT_COLORS } from '$lib/theme.js';

  let { post } = $props();

  const dotColor = $derived(CAT_COLORS[post.cat] || 'var(--accent)');
</script>

<a href="/articles/{post.id}" class="card">
  <div class="card-top">
    <span class="meta">
      <span class="dot" style="background:{dotColor}"></span>
      {post.cat}
    </span>
    <span class="date">{post.dateLabel}</span>
  </div>
  <h3>{post.title}</h3>
  <p class="excerpt kc-clamp">{post.excerpt}</p>
  <div class="spacer"></div>
  <div class="card-footer">
    {#each post.tags as tag}
      <span class="tag">#{tag}</span>
    {/each}
    <span class="flex1"></span>
    <span class="read">{post.read} min</span>
  </div>
</a>

<style>
  a.card { text-decoration: none; color: inherit; }
  .card {
    display: flex;
    flex-direction: column;
    gap: 13px;
    padding: 22px 23px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    cursor: pointer;
    transition: transform .18s ease, box-shadow .18s ease;
  }
  .card:hover { transform: translateY(-3px); }
  .card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .meta {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
    letter-spacing: .09em;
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
  .date {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--muted);
  }
  h3 {
    margin: 0;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 19.5px;
    line-height: 1.18;
    letter-spacing: -.01em;
    color: var(--ink);
    text-wrap: balance;
  }
  .excerpt {
    margin: 0;
    font-family: var(--font-body);
    font-size: 14.5px;
    line-height: 1.5;
    color: var(--muted);
  }
  .spacer {
    flex: 1;
    min-height: 4px;
  }
  .card-footer {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    border-top: 1px solid var(--line);
    padding-top: 12px;
  }
  .tag {
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--muted);
    background: var(--chip-bg);
    padding: 2px 7px;
    border-radius: 5px;
  }
  .flex1 { flex: 1; }
  .read {
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--accent);
    font-weight: 700;
    white-space: nowrap;
  }
</style>
