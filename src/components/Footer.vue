<template>
  <footer class="site-footer">
    <div class="content">
      <div class="brand">
        <strong>EPS SANITAS</strong>
        <span class="tag">Cuidamos tu salud</span>
      </div>

      <nav class="links" aria-label="Enlaces del pie">
        <a href="/">Inicio</a>
        <a href="/contactanos">Contáctanos</a>
      </nav>

      <div class="social" aria-label="Redes sociales">
        <a class="icon" href="https://www.facebook.com/SanitasOficial/?locale=es_LA" target="_blank" rel="noopener" aria-label="Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-2.9h2.2V9.3c0-2.2 1.3-3.4 3.2-3.4.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.3v1.6h2.2l-.4 2.9h-1.8v7A10 10 0 0022 12z"/></svg>
        </a>

        <a class="icon" href="https://x.com/sanitas/with_replies" target="_blank" rel="noopener" aria-label="Twitter">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M22 5.9c-.6.3-1.2.5-1.9.6.7-.4 1.2-1 1.5-1.8-.7.4-1.5.6-2.2.8A3.5 3.5 0 0012 8.7c0 .3 0 .7.1 1-2.9-.1-5.4-1.6-7.1-3.9-.3.5-.4 1-.4 1.7 0 1.2.6 2.3 1.6 3-.6 0-1.1-.2-1.6-.4 0 1.6 1.1 3 2.6 3.3-.4.1-.9.1-1.3.1-.3 0-.6 0-.9-.1.6 1.9 2.3 3.3 4.3 3.3A7 7 0 014 18.6c1.7 1.1 3.7 1.7 5.9 1.7 7.1 0 11-5.9 11-11v-.5c.8-.6 1.4-1.3 1.9-2.1-.8.4-1.6.6-2.4.7z"/></svg>
        </a>

        <a class="icon" href="https://www.instagram.com/sanitas/" target="_blank" rel="noopener" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.2A4.8 4.8 0 1016.8 13 4.8 4.8 0 0012 8.2zm6.5-2.3a1.2 1.2 0 11-1.2-1.2 1.2 1.2 0 011.2 1.2zM12 10.8A1.2 1.2 0 1110.8 12 1.2 1.2 0 0112 10.8z"/></svg>
        </a>

        <a class="icon" href="https://es.linkedin.com/company/sanitas" target="_blank" rel="noopener" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.45 20.45h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7h-3.6V9h3.5v1.6h.1a3.8 3.8 0 013.4-1.9c3.6 0 4.3 2.3 4.3 5.2v6.6zM5.34 7.43a2.09 2.09 0 11.01-4.18 2.09 2.09 0 01-.01 4.18zM7.14 20.45H3.54V9h3.6v11.45z"/></svg>
        </a>
      </div>

      <div class="right">
        <small>© {{ year }} EPS SANITAS</small>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  data() {
    return { year: new Date().getFullYear() };
  }
}
</script>

<style scoped>
.site-footer {
  background: #f2fbff;
  border-top: 1px solid rgba(0,0,0,0.06);
  color: #045c73;
  padding: 18px 12px;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial;
}
.content {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
.brand { display:flex; flex-direction:column; }
.brand .tag { font-size: 0.85rem; color:#2e6b77; margin-top:4px; }

.links { display:flex; gap:12px; }
.links a { color:#0077a3; text-decoration:none; font-weight:600; }
.links a:hover { text-decoration:underline; }

.social { display:flex; gap:8px; align-items:center; }
.icon {
  display:inline-flex;
  width:36px;
  height:36px;
  align-items:center;
  justify-content:center;
  background:#fff;
  border-radius:8px;
  color:#0077a3;
  text-decoration:none;
  box-shadow:0 1px 3px rgba(0,0,0,0.06);
  transition: transform .12s ease, box-shadow .12s ease, background .12s ease;
}
.icon svg { width:18px; height:18px; }
.icon:hover { transform: translateY(-3px); box-shadow:0 6px 18px rgba(0,0,0,0.12); background:#e8f7fb; }

.right { color:#2e6b77; }

@media (max-width:600px) {
  .content { padding: 8px 4px; text-align:center; flex-direction:column; gap:8px; }
  .links { justify-content:center; }
}
</style>