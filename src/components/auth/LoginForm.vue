<template>
  <form class="login-form" @submit.prevent="handleSubmit" novalidate>
    <!-- Email Field -->
    <FormInput
      v-model="formData.email"
      type="email"
      label="Email"
      placeholder="Email"
      :error="getError('email')"
      :disabled="isLoading"
      required
      autocomplete="email"
      @blur="validateField('email')"
    />

    <!-- Password Field -->
    <FormInput
      v-model="formData.password"
      type="password"
      label="Password"
      placeholder="Password"
      :error="getError('password')"
      :disabled="isLoading"
      required
      autocomplete="current-password"
      @blur="validateField('password')"
    />

    <!-- Remember Me Checkbox -->
    <div class="form-checkbox-wrapper">
      <label class="checkbox-label">
        <input
          v-model="formData.rememberMe"
          type="checkbox"
          class="checkbox-input"
          :disabled="isLoading"
        />
        <span class="checkbox-custom"></span>
        <span class="checkbox-text">Remember me</span>
      </label>
    </div>

    <!-- Submit Button -->
    <button
      type="submit"
      class="login-button"
      :disabled="isLoading || !isFormValid"
      :class="{ 'loading': isLoading }"
    >
      <LoadingSpinner
        v-if="isLoading"
        size="sm"
        color="white"
        class="button-spinner"
      />
      <span :class="{ 'invisible': isLoading }">
        Sign in
      </span>
    </button>

    <!-- Form-level Error Message -->
    <div v-if="authError" class="form-error" role="alert">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="error-icon">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
        <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/>
      </svg>
      {{ authError }}
    </div>

    <!-- Success Message -->
    <div v-if="loginSuccess" class="form-success" role="alert">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="success-icon">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
        <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.061L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
      </svg>
      Login successful! Redirecting...
    </div>

    <!-- Forgot Password Link -->
    <div class="forgot-password">
      <a href="#" class="forgot-link" @click.prevent="handleForgotPassword">
        Forgot password?
      </a>
    </div>

    <!-- Divider -->
    <div class="divider">
      <span class="divider-text">or</span>
    </div>

    <!-- Sign Up Link -->
    <div class="signup-prompt">
      <span class="signup-text">New to LinkedIn?</span>
      <router-link to="/signup" class="signup-link">
        Join now
      </router-link>
    </div>
  </form>
</template>

<script>
import { reactive, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import FormInput from '../common/FormInput.vue'
import LoadingSpinner from '../common/LoadingSpinner.vue'
import { useFormValidation } from '../../composables/useFormValidation.js'
import { useAuth } from '../../composables/useAuth.js'

export default {
  name: 'LoginForm',
  components: {
    FormInput,
    LoadingSpinner
  },
  setup() {
    const router = useRouter()
    
    // Form data
    const formData = reactive({
      email: '',
      password: '',
      rememberMe: false
    })

    // Form validation setup
    const {
      errors,
      validate,
      validateAll,
      clearErrors,
      getError,
      isValid,
      addRules
    } = useFormValidation()

    // Authentication setup
    const {
      login,
      loginLoading: isLoading,
      error: authError,
      loginSuccess,
      clearError,
      clearSuccess
    } = useAuth()

    // Set up validation rules
    addRules({
      email: {
        required: true,
        pattern: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
        message: 'Please enter a valid email address'
      },
      password: {
        required: true,
        minLength: 1,
        message: 'Password is required'
      }
    })

    // Computed properties
    const isFormValid = computed(() => {
      return formData.email && 
             formData.password && 
             isValid.value
    })

    // Methods
    const validateField = (field) => {
      validate(field, formData[field])
    }

    const handleSubmit = async () => {
      // Clear previous errors
      clearError()
      clearSuccess()
      
      // Validate all fields
      const isValidForm = validateAll(formData)
      
      if (!isValidForm) {
        return
      }

      // Attempt login
      const result = await login({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe
      })

      if (result.success) {
        // Redirect after successful login
        setTimeout(() => {
          router.push('/dashboard') // In a real app, this would be the main dashboard
        }, 1500)
      }
    }

    const handleForgotPassword = () => {
      // In a real app, this would open a forgot password modal or navigate to forgot password page
      alert('Forgot password functionality would be implemented here')
    }

    // Watch for successful login to redirect
    watch(loginSuccess, (newValue) => {
      if (newValue) {
        setTimeout(() => {
          // In a real LinkedIn app, this would redirect to the feed/dashboard
          console.log('Redirecting to dashboard...')
        }, 2000)
      }
    })

    // Clear auth errors when form data changes
    watch([() => formData.email, () => formData.password], () => {
      if (authError.value) {
        clearError()
      }
    })

    return {
      formData,
      isLoading,
      authError,
      loginSuccess,
      isFormValid,
      getError,
      validateField,
      handleSubmit,
      handleForgotPassword
    }
  }
}
</script>

<style scoped>
.login-form {
  width: 100%;
  max-width: var(--form-container-width);
  margin: 0 auto;
}

/* Checkbox Styling */
.form-checkbox-wrapper {
  margin-bottom: var(--spacing-6);
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  line-height: var(--line-height-normal);
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.checkbox-custom {
  position: relative;
  width: 16px;
  height: 16px;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-sm);
  background-color: var(--background-white);
  margin-right: var(--spacing-2);
  transition: var(--transition-fast);
  flex-shrink: 0;
}

.checkbox-custom::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid var(--text-white);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
  opacity: 0;
  transition: var(--transition-fast);
}

.checkbox-input:checked + .checkbox-custom {
  background-color: var(--linkedin-blue);
  border-color: var(--linkedin-blue);
}

.checkbox-input:checked + .checkbox-custom::after {
  opacity: 1;
}

.checkbox-input:focus + .checkbox-custom {
  outline: 2px solid var(--linkedin-blue);
  outline-offset: 2px;
}

.checkbox-input:disabled + .checkbox-custom {
  background-color: var(--background-gray);
  border-color: var(--border-light);
  cursor: not-allowed;
}

.checkbox-text {
  user-select: none;
}

/* Submit Button */
.login-button {
  width: 100%;
  height: var(--button-height-lg);
  background-color: var(--linkedin-blue);
  color: var(--text-white);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  border: none;
  border-radius: var(--border-radius-lg);
  cursor: pointer;
  transition: var(--transition-fast);
  margin-bottom: var(--spacing-4);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-button:hover:not(:disabled) {
  background-color: var(--linkedin-blue-hover);
}

.login-button:active:not(:disabled) {
  background-color: var(--linkedin-blue-pressed);
}

.login-button:disabled {
  background-color: var(--text-muted);
  cursor: not-allowed;
}

.login-button.loading {
  color: transparent;
}

.button-spinner {
  position: absolute;
}

.invisible {
  visibility: hidden;
}

/* Error and Success Messages */
.form-error,
.form-success {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3);
  border-radius: var(--border-radius-md);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-4);
  line-height: var(--line-height-normal);
}

.form-error {
  background-color: var(--error-light);
  color: var(--error-color);
  border: 1px solid var(--error-color);
}

.form-success {
  background-color: var(--success-light);
  color: var(--success-color);
  border: 1px solid var(--success-color);
}

.error-icon,
.success-icon {
  flex-shrink: 0;
}

/* Forgot Password Link */
.forgot-password {
  text-align: center;
  margin-bottom: var(--spacing-6);
}

.forgot-link {
  color: var(--linkedin-blue);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  transition: var(--transition-fast);
}

.forgot-link:hover {
  text-decoration: underline;
  color: var(--linkedin-blue-hover);
}

/* Divider */
.divider {
  position: relative;
  text-align: center;
  margin: var(--spacing-6) 0;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: var(--border-color);
}

.divider-text {
  background-color: var(--background-white);
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  padding: 0 var(--spacing-4);
  position: relative;
  z-index: 1;
}

/* Sign Up Prompt */
.signup-prompt {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.signup-text {
  margin-right: var(--spacing-1);
}

.signup-link {
  color: var(--linkedin-blue);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  transition: var(--transition-fast);
}

.signup-link:hover {
  text-decoration: underline;
  color: var(--linkedin-blue-hover);
}

/* Responsive Design */
@media (max-width: 767px) {
  .login-form {
    max-width: 100%;
  }
  
  .login-button {
    height: var(--input-height-lg);
    font-size: var(--font-size-base);
  }
  
  .checkbox-label {
    font-size: var(--font-size-base);
  }
}

/* Focus management for better accessibility */
.login-button:focus {
  outline: 2px solid var(--linkedin-blue-light);
  outline-offset: 2px;
}

/* Animation for success state */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-success {
  animation: slideInUp 0.3s ease-out;
}
</style>