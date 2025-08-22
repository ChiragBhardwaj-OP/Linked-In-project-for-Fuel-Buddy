<template>
  <form class="signup-form" @submit.prevent="handleSubmit" novalidate>
    <!-- First Name Field -->
    <FormInput
      v-model="formData.firstName"
      type="text"
      label="First name"
      placeholder="First name"
      :error="getError('firstName')"
      :disabled="isLoading"
      required
      autocomplete="given-name"
      @blur="validateField('firstName')"
    />

    <!-- Last Name Field -->
    <FormInput
      v-model="formData.lastName"
      type="text"
      label="Last name"
      placeholder="Last name"
      :error="getError('lastName')"
      :disabled="isLoading"
      required
      autocomplete="family-name"
      @blur="validateField('lastName')"
    />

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

    <!-- Password Field with Strength Indicator -->
    <div class="password-field-wrapper">
      <FormInput
        v-model="formData.password"
        type="password"
        label="Password (6+ characters)"
        placeholder="Password"
        :error="getError('password')"
        :disabled="isLoading"
        required
        autocomplete="new-password"
        @blur="validateField('password')"
        @input="updatePasswordStrength"
      />
      
      <!-- Password Strength Indicator -->
      <div v-if="formData.password" class="password-strength">
        <div class="strength-bar">
          <div 
            class="strength-fill" 
            :class="`strength-${passwordStrength.level}`"
            :style="{ width: `${passwordStrength.percentage}%` }"
          ></div>
        </div>
        <span class="strength-text" :class="`strength-${passwordStrength.level}`">
          {{ passwordStrength.text }}
        </span>
      </div>
    </div>

    <!-- Terms Agreement Checkbox -->
    <div class="form-checkbox-wrapper">
      <label class="checkbox-label">
        <input
          v-model="formData.agreeToTerms"
          type="checkbox"
          class="checkbox-input"
          :disabled="isLoading"
          required
        />
        <span class="checkbox-custom"></span>
        <span class="checkbox-text">
          By clicking Agree & Join, you agree to the LinkedIn 
          <a href="#" class="terms-link" @click.prevent="openTerms">User Agreement</a>, 
          <a href="#" class="terms-link" @click.prevent="openPrivacy">Privacy Policy</a>, and 
          <a href="#" class="terms-link" @click.prevent="openCookies">Cookie Policy</a>.
        </span>
      </label>
      <div v-if="getError('agreeToTerms')" class="checkbox-error">
        {{ getError('agreeToTerms') }}
      </div>
    </div>

    <!-- Submit Button -->
    <button
      type="submit"
      class="signup-button"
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
        Agree & Join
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
    <div v-if="signupSuccess" class="form-success" role="alert">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="success-icon">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
        <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.061L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
      </svg>
      Account created successfully! Welcome to LinkedIn.
    </div>

    <!-- Divider -->
    <div class="divider">
      <span class="divider-text">or</span>
    </div>

    <!-- Sign In Link -->
    <div class="signin-prompt">
      <span class="signin-text">Already on LinkedIn?</span>
      <router-link to="/login" class="signin-link">
        Sign in
      </router-link>
    </div>
  </form>
</template>

<script>
import { reactive, computed, watch, ref } from 'vue'
import { useRouter } from 'vue-router'
import FormInput from '../common/FormInput.vue'
import LoadingSpinner from '../common/LoadingSpinner.vue'
import { useFormValidation } from '../../composables/useFormValidation.js'
import { useAuth } from '../../composables/useAuth.js'

export default {
  name: 'SignupForm',
  components: {
    FormInput,
    LoadingSpinner
  },
  setup() {
    const router = useRouter()
    
    // Form data
    const formData = reactive({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      agreeToTerms: false
    })

    // Password strength state
    const passwordStrength = ref({
      level: 'weak',
      percentage: 0,
      text: 'Weak'
    })

    // Form validation setup
    const {
      errors,
      validate,
      validateAll,
      clearErrors,
      getError,
      isValid,
      addRules,
      setError
    } = useFormValidation()

    // Authentication setup
    const {
      signup,
      signupLoading: isLoading,
      error: authError,
      signupSuccess,
      clearError,
      clearSuccess
    } = useAuth()

    // Set up validation rules
    addRules({
      firstName: {
        required: true,
        minLength: 1,
        maxLength: 50,
        pattern: /^[a-zA-Z\s\-'\.]+$/,
        message: 'First name must contain only letters and be 1-50 characters'
      },
      lastName: {
        required: true,
        minLength: 1,
        maxLength: 50,
        pattern: /^[a-zA-Z\s\-'\.]+$/,
        message: 'Last name must contain only letters and be 1-50 characters'
      },
      email: {
        required: true,
        pattern: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
        message: 'Please enter a valid email address'
      },
      password: {
        required: true,
        minLength: 6,
        message: 'Password must be at least 6 characters'
      }
    })

    // Password strength calculation
    const calculatePasswordStrength = (password) => {
      if (!password) {
        return { level: 'weak', percentage: 0, text: 'Weak' }
      }

      let score = 0
      let feedback = []

      // Length check
      if (password.length >= 6) score += 20
      if (password.length >= 8) score += 10
      if (password.length >= 12) score += 10

      // Character variety checks
      if (/[a-z]/.test(password)) score += 15
      if (/[A-Z]/.test(password)) score += 15
      if (/[0-9]/.test(password)) score += 15
      if (/[^A-Za-z0-9]/.test(password)) score += 15

      // Determine strength level
      let level, text
      if (score < 30) {
        level = 'weak'
        text = 'Weak'
      } else if (score < 60) {
        level = 'fair'
        text = 'Fair'
      } else if (score < 80) {
        level = 'good'
        text = 'Good'
      } else {
        level = 'strong'
        text = 'Strong'
      }

      return {
        level,
        percentage: Math.min(score, 100),
        text
      }
    }

    // Update password strength
    const updatePasswordStrength = () => {
      passwordStrength.value = calculatePasswordStrength(formData.password)
    }

    // Computed properties
    const isFormValid = computed(() => {
      return formData.firstName && 
             formData.lastName && 
             formData.email && 
             formData.password && 
             formData.agreeToTerms &&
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
      
      // Check terms agreement separately since it's not in the validation rules
      if (!formData.agreeToTerms) {
        setError('agreeToTerms', 'You must agree to the terms and conditions')
        return
      } else {
        clearErrors('agreeToTerms')
      }
      
      if (!isValidForm) {
        return
      }

      // Attempt signup
      const result = await signup({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        agreeToTerms: formData.agreeToTerms
      })

      if (result.success) {
        // Redirect after successful signup
        setTimeout(() => {
          router.push('/dashboard') // In a real app, this would be the onboarding flow
        }, 2000)
      }
    }

    // Handle external link clicks
    const openTerms = () => {
      // In a real app, this would open the terms modal or navigate to terms page
      alert('User Agreement would open here')
    }

    const openPrivacy = () => {
      // In a real app, this would open the privacy policy modal or page
      alert('Privacy Policy would open here')
    }

    const openCookies = () => {
      // In a real app, this would open the cookie policy modal or page
      alert('Cookie Policy would open here')
    }

    // Watch for successful signup to redirect
    watch(signupSuccess, (newValue) => {
      if (newValue) {
        setTimeout(() => {
          // In a real LinkedIn app, this would redirect to onboarding or feed
          console.log('Redirecting to onboarding...')
        }, 2500)
      }
    })

    // Clear auth errors when form data changes
    watch([() => formData.email, () => formData.password], () => {
      if (authError.value) {
        clearError()
      }
    })

    // Watch password for strength calculation
    watch(() => formData.password, updatePasswordStrength)

    return {
      formData,
      passwordStrength,
      isLoading,
      authError,
      signupSuccess,
      isFormValid,
      getError,
      validateField,
      updatePasswordStrength,
      handleSubmit,
      openTerms,
      openPrivacy,
      openCookies
    }
  }
}
</script>

<style scoped>
.signup-form {
  width: 100%;
  max-width: var(--form-container-width);
  margin: 0 auto;
}

/* Password Field Wrapper */
.password-field-wrapper {
  position: relative;
}

/* Password Strength Indicator */
.password-strength {
  margin-top: var(--spacing-2);
  margin-bottom: var(--spacing-4);
}

.strength-bar {
  width: 100%;
  height: 4px;
  background-color: var(--border-light);
  border-radius: var(--border-radius-sm);
  overflow: hidden;
  margin-bottom: var(--spacing-1);
}

.strength-fill {
  height: 100%;
  transition: var(--transition-normal);
  border-radius: var(--border-radius-sm);
}

.strength-fill.strength-weak {
  background-color: var(--error-color);
}

.strength-fill.strength-fair {
  background-color: var(--warning-color);
}

.strength-fill.strength-good {
  background-color: var(--linkedin-blue);
}

.strength-fill.strength-strong {
  background-color: var(--success-color);
}

.strength-text {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  transition: var(--transition-fast);
}

.strength-text.strength-weak {
  color: var(--error-color);
}

.strength-text.strength-fair {
  color: var(--warning-color);
}

.strength-text.strength-good {
  color: var(--linkedin-blue);
}

.strength-text.strength-strong {
  color: var(--success-color);
}

/* Checkbox Styling */
.form-checkbox-wrapper {
  margin-bottom: var(--spacing-6);
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  cursor: pointer;
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  line-height: var(--line-height-relaxed);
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
  margin-right: var(--spacing-3);
  margin-top: var(--spacing-1);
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
  flex: 1;
}

.terms-link {
  color: var(--linkedin-blue);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  transition: var(--transition-fast);
}

.terms-link:hover {
  text-decoration: underline;
  color: var(--linkedin-blue-hover);
}

.checkbox-error {
  margin-top: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--error-color);
  display: flex;
  align-items: flex-start;
}

.checkbox-error::before {
  content: '⚠';
  margin-right: var(--spacing-1);
  flex-shrink: 0;
}

/* Submit Button */
.signup-button {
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

.signup-button:hover:not(:disabled) {
  background-color: var(--linkedin-blue-hover);
}

.signup-button:active:not(:disabled) {
  background-color: var(--linkedin-blue-pressed);
}

.signup-button:disabled {
  background-color: var(--text-muted);
  cursor: not-allowed;
}

.signup-button.loading {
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

/* Sign In Prompt */
.signin-prompt {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.signin-text {
  margin-right: var(--spacing-1);
}

.signin-link {
  color: var(--linkedin-blue);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  transition: var(--transition-fast);
}

.signin-link:hover {
  text-decoration: underline;
  color: var(--linkedin-blue-hover);
}

/* Responsive Design */
@media (max-width: 767px) {
  .signup-form {
    max-width: 100%;
  }
  
  .signup-button {
    height: var(--input-height-lg);
    font-size: var(--font-size-base);
  }
  
  .checkbox-label {
    font-size: var(--font-size-base);
  }
  
  .checkbox-text {
    font-size: var(--font-size-sm);
  }
}

/* Focus management for better accessibility */
.signup-button:focus {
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

/* Password strength animation */
@keyframes strengthGrow {
  from {
    width: 0;
  }
  to {
    width: var(--target-width);
  }
}

.strength-fill {
  animation: strengthGrow 0.3s ease-out;
}
</style>