<script>
  import { goto } from '$app/navigation';
  import { CAT_COLORS } from '$lib/theme.js';

  const cards = [
    {
      cat: 'Dev', label: 'Backend & architecture',
      text: "Code built to last: Go APIs, deliberate patterns, and the trade-offs we dare to name.",
      dotColor: CAT_COLORS.Dev
    },
    {
      cat: 'Cloud', label: 'Infra & Kubernetes',
      text: "Solid foundations: homelab, Terraform, and the art of sleeping soundly on deployment night.",
      dotColor: CAT_COLORS.Cloud
    },
    {
      cat: 'IA', label: 'LLM, RAG & embeddings',
      text: "Putting AI to work for real, without the hype: what works, what breaks, what we keep.",
      dotColor: CAT_COLORS.IA
    }
  ];
</script>

<section class="about">
  <!-- Hero -->
  <div class="hero-grid">
    <div class="bio">
      <span class="eyebrow">About</span>
      <h1>Lorem ipsum dolor sit amet sit.</h1>
      <p class="bio-primary">
        Lorem ipsum dolor sit amet sit. Suscipit invidunt minim dolore. Tincidunt et exerci clita. Esse sanctus ipsum sit labore consectetuer aliquyam at id ut vero.
      </p>
      <p class="bio-secondary">
        Lorem ipsum dolor sit amet sit. Suscipit invidunt minim dolore. Tincidunt et exerci clita. Esse sanctus ipsum sit labore consectetuer aliquyam at id ut vero. Dolore nonumy tempor duo ut elitr illum velit diam voluptua dolor et accusam in zzril amet.
      </p>
      <div class="cta-row">
        <a href="/" class="btn-primary">GitHub</a>
        <a href="/" class="btn-secondary">LinkedIn</a>
        <button class="btn-secondary" onclick={() => goto('/')}>← See the articles</button>
      </div>
    </div>
    <div class="photo-frame">
      <div class="photo-grain"></div>
      <div class="photo-circle">
        <img src="/uploads/your-logo.jpeg" alt="Your Logo" />
      </div>
    </div>
  </div>

  <!-- Cards -->
  <div class="cards-section">
    <h2>Lorem ipsum</h2>
    <div class="cards-grid">
      {#each cards as card}
        <div class="card">
          <div class="card-meta">
            <span class="dot" style="background:{card.dotColor}"></span>
            <span class="card-cat">{card.cat}</span>
          </div>
          <div class="card-label">{card.label}</div>
          <p class="card-text">{card.text}</p>
        </div>
      {/each}
    </div>
  </div>

  <div class="other-block">
    <h2>Lorem ipsum dolor sit amet sit.</h2>
    <p>
      Lorem ipsum dolor sit amet sit. Suscipit invidunt minim dolore. Tincidunt et exerci clita. Esse sanctus ipsum sit labore consectetuer aliquyam at id ut vero.
    </p>
  </div>

  <!-- Contact CTA -->
  <div class="contact-cta">
    <h2>Let's build something together ?</h2>
    <a href="/" class="btn-primary large">Contact me</a>
  </div>
</section>

<style>
  .about {
    max-width: 1000px;
    margin: 0 auto;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1.25fr .75fr;
    gap: 34px;
    align-items: center;
    margin-bottom: 52px;
  }
  .eyebrow {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: .18em;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 700;
  }
  h1 {
    margin: 14px 0 18px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 44px;
    line-height: 1.04;
    letter-spacing: -.025em;
    color: var(--ink);
  }
  .bio-primary {
    margin: 0 0 16px;
    font-family: var(--font-body);
    font-size: 18.5px;
    line-height: 1.62;
    color: var(--ink);
  }
  .bio-secondary {
    margin: 0 0 24px;
    font-family: var(--font-body);
    font-size: 18.5px;
    line-height: 1.62;
    color: var(--muted);
  }
  .cta-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
  .btn-primary {
    background: var(--accent);
    color: var(--accent-ink);
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 14px;
    padding: 10px 18px;
    border-radius: var(--radius-sm);
    text-decoration: none;
    cursor: pointer;
    border: none;
    transition: filter .15s;
  }
  .btn-primary:hover { filter: brightness(1.06); }
  .btn-primary.large {
    font-size: 15px;
    padding: 12px 24px;
    display: inline-block;
  }
  .btn-secondary {
    background: var(--chip-bg);
    color: var(--ink);
    border: 1px solid var(--line);
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 14px;
    padding: 10px 18px;
    border-radius: var(--radius-sm);
    text-decoration: none;
    cursor: pointer;
    transition: border-color .15s;
  }
  .btn-secondary:hover { border-color: var(--accent); }
  .photo-frame {
    aspect-ratio: 1;
    border-radius: var(--radius);
    background: var(--hero-bg);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .photo-grain {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(135deg, var(--hero-grain) 0 1px, transparent 1px 12px);
  }
  .photo-circle {
    position: relative;
    width: 160px;
    height: 160px;
    border-radius: 50%;
    overflow: hidden;
    border: 3px solid var(--surface);
    background: #fff;
    box-shadow: 0 16px 40px -16px rgba(0,0,0,.5);
  }
  .photo-circle img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 47%;
  }

  .cards-section { margin-bottom: 50px; }
  h2 {
    margin: 0 0 18px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 24px;
    letter-spacing: -.015em;
    color: var(--ink);
  }
  .cards-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
  }
  .card {
    padding: 24px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }
  .card-meta {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 12px;
  }
  .dot {
    width: 11px;
    height: 11px;
    border-radius: 3px;
    display: inline-block;
    flex: none;
  }
  .card-cat {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .card-label {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 18px;
    color: var(--ink);
    margin-bottom: 8px;
  }
  .card-text {
    margin: 0;
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.55;
    color: var(--muted);
  }

  .other-block {
    background: var(--footer-bg);
    border-radius: var(--radius);
    padding: 36px 38px;
    margin-bottom: 50px;
  }
  .other-block h2 {
    margin-bottom: 12px;
  }
  .other-block p {
    margin: 0;
    max-width: 64ch;
    font-family: var(--font-body);
    font-size: 18px;
    line-height: 1.65;
  }

  .contact-cta {
    text-align: center;
    padding: 6px 0 24px;
  }
  .contact-cta h2 {
    font-size: 26px;
    letter-spacing: -.02em;
    margin-bottom: 10px;
  }
  .contact-cta p {
    margin: 0 0 20px;
    font-family: var(--font-body);
    font-size: 17px;
    color: var(--muted);
  }
</style>
