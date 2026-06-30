<footer>
  <div class="inner">
    <div class="brand">
      <div class="avatar">
        <img src="/uploads/your-logo.jpeg" alt="Your Logo" />
      </div>
      <span class="copy">© 2026 Your Blog Name — Lorem ipsum dolor sit amet sit.</span>
    </div>
    <div class="links">
      <a href="/" class="link">GitHub</a>
      <a href="/" class="link">LinkedIn</a>
      <a href="/" class="link">RSS</a>
    </div>
  </div>
</footer>

<style>
  footer {
    position: relative;
    z-index: 1;
    background: var(--footer-bg);
  }
  .inner {
    max-width: 1140px;
    margin: 0 auto;
    padding: 26px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    overflow: hidden;
    border: 1px solid var(--line);
    background: #fff;
    flex: none;
  }
  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 47%;
  }
  .copy {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--footer-muted);
  }
  .links {
    display: flex;
    gap: 18px;
    font-family: var(--font-display);
    font-size: 14px;
  }
  .link {
    color: var(--muted);
    text-decoration: none;
    cursor: pointer;
    transition: color .15s;
  }
  .link:hover { color: var(--accent); }
</style>
