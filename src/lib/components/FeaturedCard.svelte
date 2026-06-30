<script>
  import { CAT_COLORS } from '$lib/theme.js';

  let { post } = $props();

  const dotColor = $derived(CAT_COLORS[post.cat] || 'var(--accent)');
</script>

<section class="featured-section">
  <div class="section-header">
    <span class="label">Featured post</span>
    <span class="rule"></span>
  </div>
  <article class="card">
    <div class="content">
      <span class="meta">
        <span class="dot" style="background:{dotColor}"></span>
        {post.cat}
      </span>
      <h2>{post.title}</h2>
      <p class="excerpt">{post.excerpt}</p>
      <div class="tags">
        {#each post.tags as tag}
          <span class="tag">#{tag}</span>
        {/each}
      </div>
      <div class="footer">
        <a class="cta" href="/articles/{post.id}">Read the article →</a>
        <span class="date-read">{post.dateLabel} · {post.read} min</span>
      </div>
    </div>
    <div class="cover">
      <div class="cover-grain"></div>
      <span class="cover-label">// article image cover</span>
    </div>
  </article>
</section>

<style>
  .featured-section { margin-bottom: 44px; }
  .section-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }
  .label {
    font-family: var(--font-mono);
    font-size: 11.5px;
    letter-spacing: .18em;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 700;
    white-space: nowrap;
  }
  .rule {
    height: 1px;
    flex: 1;
    background: var(--line);
  }
  .card {
    display: grid;
    grid-template-columns: 1.08fr .92fr;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--surface);
    box-shadow: var(--shadow);
  }
  .content {
    padding: 32px 34px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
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
  h2 {
    margin: 0;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 33px;
    line-height: 1.08;
    letter-spacing: -.02em;
    color: var(--ink);
    text-wrap: balance;
  }
  .excerpt {
    margin: 0;
    font-family: var(--font-body);
    font-size: 16.5px;
    line-height: 1.55;
    color: var(--muted);
    max-width: 46ch;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    align-items: center;
    margin-top: 2px;
  }
  .tag {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--muted);
    background: var(--chip-bg);
    border: 1px solid var(--line);
    padding: 3px 8px;
    border-radius: 6px;
  }
  .footer {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: auto;
    padding-top: 14px;
  }
  .cta {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: var(--accent);
    color: var(--accent-ink);
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 14px;
    padding: 10px 18px;
    border-radius: var(--radius-sm);
    text-decoration: none;
    cursor: pointer;
    transition: filter .15s;
  }
  .cta:hover { filter: brightness(1.06); }
  .date-read {
    font-family: var(--font-mono);
    font-size: 11.5px;
    color: var(--muted);
  }
  .cover {
    position: relative;
    background: var(--hero-bg);
    min-height: 308px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-left: 1px solid var(--line);
    overflow: hidden;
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
</style>
