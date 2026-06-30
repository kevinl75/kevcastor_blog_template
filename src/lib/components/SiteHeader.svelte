<script>
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { theme } from '$lib/stores/theme.svelte.js';
  import { ui } from '$lib/stores/ui.svelte.js';

  const isDark = $derived(theme.mode === 'dark');
  const modeIcon = $derived(isDark ? '☀' : '☾');

  function handleSearch(e) {
    ui.q = e.target.value;
    if ($page.url.pathname !== '/') goto('/');
  }
</script>

<header>
  <div class="inner">
    <a href="/" class="brand">
      <div class="avatar">
        <img src="/uploads/your-logo.jpeg" alt="Your Logo" />
      </div>
      <div>
        <div class="name">Your Blog Name</div>
        <div class="tagline">Lorem ipsum dolor sit amet sit</div>
      </div>
    </a>

    <nav>
      <a href="/" class="nav-link" class:active={$page.url.pathname === '/'}>Articles</a>
      <a href="/" class="nav-link">Categories</a>
      <a href="/about" class="nav-link" class:active={$page.url.pathname === '/about'}>About</a>
    </nav>

    <div class="spacer"></div>

    <div class="controls">
      <div class="search-box">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="2" stroke-linecap="round">
          <circle cx="11" cy="11" r="7"></circle>
          <line x1="21" y1="21" x2="16.5" y2="16.5"></line>
        </svg>
        <input
          value={ui.q}
          oninput={handleSearch}
          placeholder="Article or tag…"
        />
      </div>
      <button
        class="theme-toggle"
        onclick={() => (theme.mode = theme.mode === 'light' ? 'dark' : 'light')}
        title="Basculer le thème"
      >
        {modeIcon}
      </button>
    </div>
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 5;
    background: color-mix(in srgb, var(--paper) 86%, transparent);
    backdrop-filter: saturate(1.3) blur(10px);
    -webkit-backdrop-filter: saturate(1.3) blur(10px);
    border-bottom: 1px solid var(--line);
  }
  .inner {
    max-width: 1140px;
    margin: 0 auto;
    padding: 13px 24px;
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 13px;
    min-width: 0;
    cursor: pointer;
    text-decoration: none;
  }
  .avatar {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    overflow: hidden;
    border: 1px solid var(--line);
    background: #fff;
    flex: none;
    box-shadow: var(--shadow);
  }
  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 47%;
  }
  .name {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 19px;
    line-height: 1;
    letter-spacing: -.015em;
    color: var(--ink);
  }
  .tagline {
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--muted);
    margin-top: 4px;
    letter-spacing: .02em;
  }
  nav {
    display: flex;
    gap: 20px;
    margin-left: 14px;
    font-size: 14px;
    font-family: var(--font-display);
  }
  .nav-link {
    color: var(--muted);
    cursor: pointer;
    font-weight: 400;
    text-decoration: none;
    transition: color .15s;
  }
  .nav-link:hover { color: var(--accent); }
  .nav-link.active {
    color: var(--ink);
    font-weight: 600;
  }
  .spacer { flex: 1; }
  .controls {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .search-box {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    padding: 8px 12px;
    box-shadow: var(--shadow);
  }
  .search-box input {
    border: none;
    background: transparent;
    outline: none;
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 14px;
    width: 168px;
  }
  .search-box input::placeholder {
    color: var(--muted);
    opacity: .8;
  }
  .theme-toggle {
    width: 39px;
    height: 39px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-sm);
    border: 1px solid var(--line);
    background: var(--chip-bg);
    color: var(--ink);
    cursor: pointer;
    font-size: 16px;
    transition: border-color .15s;
  }
  .theme-toggle:hover { border-color: var(--accent); }
</style>
