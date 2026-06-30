<script>
  import '../app.css';
  import { theme } from '$lib/stores/theme.svelte.js';
  import { themeVars } from '$lib/theme.js';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';

  let { children } = $props();

  const vars = $derived(themeVars(theme.direction, theme.mode));
  const rootStyle = $derived(
    Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(';')
  );
</script>

<div class="root" style={rootStyle}>
  <!-- Grain texture overlay -->
  <div class="grain" aria-hidden="true"></div>

  <SiteHeader />

  <main>
    {@render children()}
  </main>

  <SiteFooter />
</div>

<style>
  .root {
    background: var(--paper);
    color: var(--ink);
    font-family: var(--font-body);
    min-height: 100vh;
    transition: background .35s ease, color .35s ease;
  }
  .grain {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: var(--grain);
    mix-blend-mode: multiply;
    background:
      repeating-linear-gradient(91deg, rgba(110,72,36,.06) 0 1px, transparent 1px 7px),
      repeating-linear-gradient(2deg, rgba(110,72,36,.035) 0 1px, transparent 2px 16px);
  }
  main {
    position: relative;
    z-index: 1;
    max-width: 1140px;
    margin: 0 auto;
    padding: 36px 24px 76px;
  }
</style>
