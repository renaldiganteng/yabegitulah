<script setup lang="ts">
import { useLoginForm } from '../composables/useLoginForm'

const {
  email,
  password,
  rememberMe,
  showPassword,
  isSubmitting,
  togglePasswordVisibility,
  submit,
} = useLoginForm()
</script>

<template>
  <main class="login-page">
    <section class="login-card" aria-labelledby="login-title">
      <div class="login-header">
        <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="56" height="56" />
        <p class="eyebrow">Selamat datang</p>
        <h1 id="login-title">Masuk ke akun Anda</h1>
        <p class="subtitle">Silakan masukkan detail akun Anda untuk melanjutkan.!</p>
      </div>

      <form class="login-form" @submit.prevent="submit">
        <div class="field">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="nama@contoh.com"
            required
          />
        </div>

        <div class="field">
          <div class="label-row">
            <label for="password">Password</label>
            <a class="forgot-link" href="#" @click.prevent>Lupa password?</a>
          </div>
          <div class="password-wrap">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              name="password"
              autocomplete="current-password"
              placeholder="Masukkan password"
              required
            />
            <button
              type="button"
              class="toggle-password"
              :aria-label="showPassword ? 'Sembunyikan password' : 'Tampilkan password'"
              @click="togglePasswordVisibility"
            >
              {{ showPassword ? 'Sembunyikan' : 'Tampilkan' }}
            </button>
          </div>
        </div>

        <label class="remember">
          <input v-model="rememberMe" type="checkbox" name="remember" />
          <span>Ingat saya</span>
        </label>

        <button type="submit" class="submit-btn" :disabled="isSubmitting">
          {{ isSubmitting ? 'Memproses...' : 'Masuk' }}
        </button>
      </form>

      <p class="footer-text">
        Belum punya akun?
        <a href="#" @click.prevent>Daftar</a>
      </p>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

.login-card {
  width: 100%;
  max-width: 440px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo {
  margin-bottom: 1rem;
}

.eyebrow {
  font-size: 0.875rem;
  font-weight: 600;
  color: hsla(160, 100%, 37%, 1);
  margin-bottom: 0.5rem;
  letter-spacing: 0.02em;
}

h1 {
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--color-heading);
  line-height: 1.2;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: var(--color-text);
  font-size: 0.95rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label,
.label-row label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-heading);
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.forgot-link {
  font-size: 0.85rem;
  color: hsla(160, 100%, 37%, 1);
  text-decoration: none;
  padding: 0;
}

.forgot-link:hover {
  text-decoration: underline;
  background: transparent;
}

input[type='email'],
input[type='password'],
input[type='text'] {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.95rem;
  color: var(--color-text);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

input[type='email']:focus,
input[type='password']:focus,
input[type='text']:focus {
  border-color: hsla(160, 100%, 37%, 1);
  box-shadow: 0 0 0 3px hsla(160, 100%, 37%, 0.15);
}

input::placeholder {
  color: var(--color-text);
  opacity: 0.55;
}

.password-wrap {
  position: relative;
}

.password-wrap input {
  padding-right: 6.5rem;
}

.toggle-password {
  position: absolute;
  top: 50%;
  right: 0.5rem;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: var(--color-text);
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.4rem 0.5rem;
  cursor: pointer;
  border-radius: 6px;
}

.toggle-password:hover {
  color: var(--color-heading);
  background: var(--color-background-mute);
}

.remember {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  color: var(--color-text);
  cursor: pointer;
  width: fit-content;
}

.remember input {
  width: 1rem;
  height: 1rem;
  accent-color: hsla(160, 100%, 37%, 1);
}

.submit-btn {
  width: 100%;
  padding: 0.85rem 1rem;
  border: none;
  border-radius: 10px;
  background: hsla(160, 100%, 37%, 1);
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.2s, opacity 0.2s;
}

.submit-btn:hover:not(:disabled) {
  opacity: 0.95;
  box-shadow: 0 8px 24px hsla(160, 100%, 37%, 0.3);
}

.submit-btn:active:not(:disabled) {
  transform: translateY(1px);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.footer-text {
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: var(--color-text);
}

.footer-text a {
  color: hsla(160, 100%, 37%, 1);
  font-weight: 500;
  text-decoration: none;
  padding: 0;
}

.footer-text a:hover {
  text-decoration: underline;
  background: transparent;
}

@media (max-width: 480px) {
  .login-card {
    padding: 2rem 1.5rem;
  }

  h1 {
    font-size: 1.5rem;
  }
}
</style>
