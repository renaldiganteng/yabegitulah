<script setup lang="ts">
const appName = 'Yabegitulah'
</script>

<template>
  <main class="home-page">
    <section class="hero">
      <p class="eyebrow">Homepage</p>
      <h1>Selamat datang di {{ appName }}</h1>
      <p class="subtitle">
        Ini adalah halaman beranda sederhana yang dibuat di branch fitur lain untuk simulasi konflik.
      </p>
      <button type="button" class="cta">Mulai</button>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.hero {
  max-width: 640px;
  text-align: center;
}

.eyebrow {
  color: hsla(160, 100%, 37%, 1);
  font-weight: 600;
  margin-bottom: 0.75rem;
}

h1 {
  font-size: 2.5rem;
  line-height: 1.1;
  color: var(--color-heading);
  margin-bottom: 1rem;
}

.subtitle {
  color: var(--color-text);
  margin-bottom: 1.5rem;
}

.cta {
  border: none;
  border-radius: 10px;
  padding: 0.8rem 1.25rem;
  background: hsla(160, 100%, 37%, 1);
  color: white;
  font-weight: 600;
  cursor: pointer;
}
</style>
