<template>
  <div class="form-input-wrapper">
    <label v-if="label" :for="inputId" class="form-input-label">
      {{ label }}
      <span v-if="required" class="required-asterisk">*</span>
    </label>
    
    <div class="form-input-container" :class="{ 'has-error': hasError, 'has-icon': hasIcon }">
      <input
        :id="inputId"
        ref="inputRef"
        :type="computedType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :autocomplete="autocomplete"
        :class="inputClasses"
        @input="handleInput"
        @blur="handleBlur"
        @focus="handleFocus"
      />
      
      <!-- Password visibility toggle -->
      <button
        v-if="type === 'password'"
        type="button"
        class="password-toggle"
        @click="togglePasswordVisibility"
        :aria-label="showPassword ? 'Hide password' : 'Show password'"
      >
        <svg v-if="showPassword" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
          <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
          <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.708zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
        </svg>
        <svg v-else width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
          <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
        </svg>
      </button>
    </div>
    
    <!-- Error message -->
    <div v-if="hasError" class="form-input-error" role="alert">
      {{ errorMessage }}
    </div>
    
    <!-- Helper text -->
    <div v-if="helperText && !hasError" class="form-input-helper">
      {{ helperText }}
    </div>
  </div>
</template>

<script>
import { computed, ref, nextTick } from 'vue'

export default {
  name: 'FormInput',
  props: {
    modelValue: {
      type: [String, Number],
      default: ''
    },
    type: {
      type: String,
      default: 'text',
      validator: (value) => ['text', 'email', 'password', 'tel', 'url', 'search'].includes(value)
    },
    label: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    required: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: ''
    },
    helperText: {
      type: String,
      default: ''
    },
    autocomplete: {
      type: String,
      default: ''
    },
    size: {
      type: String,
      default: 'md',
      validator: (value) => ['sm', 'md', 'lg'].includes(value)
    },
    id: {
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue', 'blur', 'focus', 'input'],
  setup(props, { emit }) {
    const inputRef = ref(null)
    const showPassword = ref(false)
    const isFocused = ref(false)

    // Generate unique ID for the input
    const inputId = computed(() => {
      return props.id || `form-input-${Math.random().toString(36).substr(2, 9)}`
    })

    // Compute the actual input type (for password visibility toggle)
    const computedType = computed(() => {
      if (props.type === 'password' && showPassword.value) {
        return 'text'
      }
      return props.type
    })

    // Check if there's an error
    const hasError = computed(() => {
      return Boolean(props.error)
    })

    // Get error message
    const errorMessage = computed(() => {
      return props.error
    })

    // Check if input has icon (password toggle)
    const hasIcon = computed(() => {
      return props.type === 'password'
    })

    // Compute input classes
    const inputClasses = computed(() => {
      return [
        'form-input',
        `form-input--${props.size}`,
        {
          'form-input--error': hasError.value,
          'form-input--disabled': props.disabled,
          'form-input--focused': isFocused.value,
          'form-input--with-icon': hasIcon.value
        }
      ]
    })

    // Handle input events
    const handleInput = (event) => {
      emit('update:modelValue', event.target.value)
      emit('input', event)
    }

    const handleBlur = (event) => {
      isFocused.value = false
      emit('blur', event)
    }

    const handleFocus = (event) => {
      isFocused.value = true
      emit('focus', event)
    }

    // Toggle password visibility
    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value
      // Keep focus on input after toggle
      nextTick(() => {
        if (inputRef.value) {
          inputRef.value.focus()
        }
      })
    }

    // Focus method for parent components
    const focus = () => {
      if (inputRef.value) {
        inputRef.value.focus()
      }
    }

    return {
      inputRef,
      showPassword,
      isFocused,
      inputId,
      computedType,
      hasError,
      errorMessage,
      hasIcon,
      inputClasses,
      handleInput,
      handleBlur,
      handleFocus,
      togglePasswordVisibility,
      focus
    }
  }
}
</script>

<style scoped>
.form-input-wrapper {
  width: 100%;
  margin-bottom: var(--form-field-spacing);
}

.form-input-label {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
  line-height: var(--line-height-normal);
}

.required-asterisk {
  color: var(--error-color);
  margin-left: var(--spacing-1);
}

.form-input-container {
  position: relative;
  width: 100%;
}

.form-input {
  width: 100%;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  color: var(--text-primary);
  background-color: var(--background-white);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  transition: var(--transition-fast);
  outline: none;
  appearance: none;
}

/* Size variants */
.form-input--sm {
  height: var(--input-height-sm);
  padding: 0 var(--spacing-3);
  font-size: var(--font-size-sm);
}

.form-input--md {
  height: var(--input-height-md);
  padding: 0 var(--input-padding-x);
}

.form-input--lg {
  height: var(--input-height-lg);
  padding: 0 var(--spacing-5);
  font-size: var(--font-size-lg);
}

/* Input with icon (password field) */
.form-input--with-icon {
  padding-right: var(--spacing-12);
}

/* States */
.form-input:hover:not(:disabled) {
  border-color: var(--linkedin-blue-light);
}

.form-input:focus,
.form-input--focused {
  border-color: var(--border-focus);
  box-shadow: 0 0 0 1px var(--border-focus);
}

.form-input--error {
  border-color: var(--error-color);
  box-shadow: 0 0 0 1px var(--error-color);
}

.form-input--error:focus {
  border-color: var(--error-color);
  box-shadow: 0 0 0 1px var(--error-color);
}

.form-input--disabled {
  background-color: var(--background-gray);
  color: var(--text-muted);
  cursor: not-allowed;
  opacity: 0.6;
}

.form-input::placeholder {
  color: var(--text-placeholder);
  font-weight: var(--font-weight-normal);
}

/* Password toggle button */
.password-toggle {
  position: absolute;
  right: var(--spacing-3);
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: var(--spacing-2);
  border-radius: var(--border-radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-fast);
}

.password-toggle:hover {
  color: var(--text-primary);
  background-color: var(--background-gray);
}

.password-toggle:focus {
  outline: 2px solid var(--linkedin-blue);
  outline-offset: 1px;
}

/* Error message */
.form-input-error {
  margin-top: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--error-color);
  line-height: var(--line-height-normal);
  display: flex;
  align-items: flex-start;
}

.form-input-error::before {
  content: '⚠';
  margin-right: var(--spacing-1);
  flex-shrink: 0;
}

/* Helper text */
.form-input-helper {
  margin-top: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  line-height: var(--line-height-normal);
}

/* Focus animations */
@keyframes focusRing {
  0% {
    box-shadow: 0 0 0 0 var(--border-focus);
  }
  100% {
    box-shadow: 0 0 0 1px var(--border-focus);
  }
}

.form-input:focus {
  animation: focusRing 0.2s ease-out;
}

/* Responsive adjustments */
@media (max-width: 767px) {
  .form-input--lg {
    height: var(--input-height-md);
    font-size: var(--font-size-base);
  }
  
  .form-input-label {
    font-size: var(--font-size-base);
  }
}
</style>