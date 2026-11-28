import { ref } from 'vue'
import { authService } from '../services/authService'
import type { LoginCredentials } from '../types/auth'

export function useLoginForm() {
  const email = ref('')
  const password = ref('')
  const rememberMe = ref(false)
  const showPassword = ref(false)
  const isSubmitting = ref(false)

  function togglePasswordVisibility() {
    showPassword.value = !showPassword.value
  }

  async function submit() {
    if (isSubmitting.value) return

    const credentials: LoginCredentials = {
      email: email.value,
      password: password.value,
      rememberMe: rememberMe.value,
    }

    isSubmitting.value = true
    try {
      await authService.login(credentials)
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    email,
    password,
    rememberMe,
    showPassword,
    isSubmitting,
    togglePasswordVisibility,
    submit,
  }
}
