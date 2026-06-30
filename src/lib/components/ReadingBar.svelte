<script>
  let barEl = $state(null);

  $effect(() => {
    const onScroll = () => {
      if (!barEl) return;
      const h = document.documentElement;
      const max = (h.scrollHeight - h.clientHeight) || 1;
      const pct = Math.min(100, Math.max(0, window.scrollY / max * 100));
      barEl.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<div bind:this={barEl} class="bar"></div>

<style>
  .bar {
    position: fixed;
    left: 0;
    top: 0;
    height: 3px;
    width: 0%;
    background: var(--accent);
    z-index: 8;
    transition: width .1s linear;
  }
</style>
