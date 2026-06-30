<script>
  import { ui } from '$lib/stores/ui.svelte.js';
  import { CAT_COLORS, CHIP_ACTIVE_BG } from '$lib/theme.js';

  const CATS = ['All', 'Dev', 'Cloud', 'IA'];
</script>

<div class="chips">
  {#each CATS as cat}
    {@const active = ui.cat === cat}
    {@const dotColor = cat === 'All' ? 'var(--muted)' : (CAT_COLORS[cat] || 'var(--accent)')}
    {@const activeBg = CHIP_ACTIVE_BG[cat] || 'var(--ink)'}
    <button
      class="chip"
      class:active
      style:background={active ? activeBg : 'var(--chip-bg)'}
      style:color={active ? (cat === 'All' ? 'var(--paper)' : '#fff') : 'var(--ink)'}
      style:border-color={active ? activeBg : 'var(--line)'}
      onclick={() => (ui.cat = cat)}
    >
      <span class="dot" style="background:{dotColor}"></span>
      {cat}
    </button>
  {/each}
</div>

<style>
  .chips {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 13px;
    border-radius: 999px;
    border: 1px solid var(--line);
    cursor: pointer;
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 500;
    transition: all .18s ease;
  }
  .chip.active { font-weight: 600; }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 3px;
    display: inline-block;
    flex: none;
  }
</style>
