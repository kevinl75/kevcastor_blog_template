<script>
  import { ui } from '$lib/stores/ui.svelte.js';
  import { POSTS } from '$lib/data/posts.js';
  import FeaturedCard from '$lib/components/FeaturedCard.svelte';
  import PostCard from '$lib/components/PostCard.svelte';
  import CategoryChips from '$lib/components/CategoryChips.svelte';

  const filtered = $derived.by(() => {
    const query = (ui.q || '').trim().toLowerCase();
    return POSTS.filter(a => {
      const okCat = ui.cat === 'All' || a.cat === ui.cat;
      const okQ = !query
        || a.title.toLowerCase().includes(query)
        || a.tags.some(t => t.toLowerCase().includes(query))
        || a.cat.toLowerCase().includes(query);
      return okCat && okQ;
    });
  });

  const isBrowsing = $derived(ui.cat === 'All' && !ui.q.trim());

  const featured = $derived(
    isBrowsing ? (POSTS.find(a => a.featured) || POSTS[0]) : null
  );

  const gridPosts = $derived(
    isBrowsing
      ? POSTS.filter(a => a !== featured).slice(0, 5)
      : filtered
  );

  const listHeading = $derived(
    isBrowsing
      ? 'The last articles'
      : `${filtered.length} results${filtered.length > 1 ? 's' : ''}`
  );

  const countLabel = $derived(
    isBrowsing
      ? '5 most recent'
      : `research : « ${ui.q || ui.cat} »`
  );
</script>

<!-- Featured -->
{#if featured}
  <FeaturedCard post={featured} />
{/if}

<!-- Article list -->
<section>
  <div class="list-header">
    <div class="list-title">
      <h3>{listHeading}</h3>
      <span class="count">{countLabel}</span>
    </div>
    <CategoryChips />
  </div>

  {#if gridPosts.length > 0}
    <div class="grid">
      {#each gridPosts as post (post.id)}
        <PostCard {post} />
      {/each}
    </div>
  {:else}
    <div class="empty">
      <div class="empty-title">Nothing here.</div>
      <div class="empty-desc">
        No article match your request « {ui.q} ». Try another word or another tag.
      </div>
    </div>
  {/if}
</section>

<style>
  .list-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 18px;
  }
  .list-title {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }
  h3 {
    margin: 0;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 21px;
    letter-spacing: -.01em;
    color: #21392E;
  }
  .count {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--muted);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(308px, 1fr));
    gap: 18px;
  }
  .empty {
    text-align: center;
    padding: 64px 20px;
    border: 1px dashed var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .empty-title {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 21px;
    color: var(--ink);
    margin-bottom: 8px;
  }
  .empty-desc {
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--muted);
  }
</style>
