import { ref, computed, reactive } from 'vue'

/**
 * Form validation composable with LinkedIn-style validation rules
 * Provides real-time validation, error handling, and form state management
 */
export function useFormValidation(initialRules = {}) {
  // Reactive state for form errors
  const errors = reactive({})
  
  // Reactive state for field touched status
  const touched = reactive({})
  
  // Reactive state for validation rules
  const rules = reactive(initialRules)
  
  // Loading state for async validation
  const isValidating = ref(false)

  /**
   * LinkedIn-style validation rules
   */
  const validationRules = {
    // Email validation - LinkedIn format
    email: {
      required: true,
      pattern: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
      message: 'Please enter a valid email address'
    },
    
    // Password validation - LinkedIn requirements
    password: {
      required: true,
      minLength: 6,
      maxLength: 200,
      message: 'Password must be at least 6 characters'
    },
    
    // Strong password validation
    strongPassword: {
      required: true,
      minLength: 8,
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      message: 'Password must contain at least 8 characters with uppercase, lowercase, and number'
    },
    
    // First name validation
    firstName: {
      required: true,
      minLength: 1,
      maxLength: 50,
      pattern: /^[a-zA-Z\s\-'\.]+$/,
      message: 'First name must be 1-50 characters and contain only letters'
    },
    
    // Last name validation
    lastName: {
      required: true,
      minLength: 1,
      maxLength: 50,
      pattern: /^[a-zA-Z\s\-'\.]+$/,
      message: 'Last name must be 1-50 characters and contain only letters'
    },
    
    // Phone number validation (optional)
    phone: {
      required: false,
      pattern: /^[\+]?[1-9][\d]{0,15}$/,
      message: 'Please enter a valid phone number'
    },
    
    // URL validation (optional)
    url: {
      required: false,
      pattern: /^https?:\/\/.+\..+/,
      message: 'Please enter a valid URL'
    }
  }

  /**
   * Validate a single field value against its rules
   * @param {string} field - Field name
   * @param {any} value - Field value
   * @param {Object} fieldRules - Validation rules for the field
   * @returns {string|null} Error message or null if valid
   */
  const validateField = (field, value, fieldRules = null) => {
    const rulesToUse = fieldRules || rules[field] || {}
    
    // Convert value to string for validation
    const stringValue = String(value || '').trim()
    
    // Required field validation
    if (rulesToUse.required && !stringValue) {
      return rulesToUse.message || `${field} is required`
    }
    
    // Skip other validations if field is empty and not required
    if (!stringValue && !rulesToUse.required) {
      return null
    }
    
    // Minimum length validation
    if (rulesToUse.minLength && stringValue.length < rulesToUse.minLength) {
      return rulesToUse.message || `${field} must be at least ${rulesToUse.minLength} characters`
    }
    
    // Maximum length validation
    if (rulesToUse.maxLength && stringValue.length > rulesToUse.maxLength) {
      return rulesToUse.message || `${field} must be no more than ${rulesToUse.maxLength} characters`
    }
    
    // Pattern validation
    if (rulesToUse.pattern && !rulesToUse.pattern.test(stringValue)) {
      return rulesToUse.message || `${field} format is invalid`
    }
    
    // Custom validation function
    if (rulesToUse.validator && typeof rulesToUse.validator === 'function') {
      const customResult = rulesToUse.validator(stringValue)
      if (customResult !== true) {
        return customResult || `${field} is invalid`
      }
    }
    
    return null
  }

  /**
   * Validate a field and update error state
   * @param {string} field - Field name
   * @param {any} value - Field value
   * @param {Object} fieldRules - Optional field-specific rules
   */
  const validate = (field, value, fieldRules = null) => {
    const error = validateField(field, value, fieldRules)
    
    if (error) {
      errors[field] = error
    } else {
      delete errors[field]
    }
    
    // Mark field as touched
    touched[field] = true
    
    return !error
  }

  /**
   * Validate all fields in the form data
   * @param {Object} formData - Form data object
   * @returns {boolean} True if all fields are valid
   */
  const validateAll = (formData) => {
    let isValid = true
    
    // Clear previous errors
    Object.keys(errors).forEach(key => delete errors[key])
    
    // Validate each field that has rules
    Object.keys(rules).forEach(field => {
      const value = formData[field]
      const fieldValid = validate(field, value)
      if (!fieldValid) {
        isValid = false
      }
    })
    
    return isValid
  }

  /**
   * Clear validation errors for a specific field or all fields
   * @param {string} field - Field name (optional)
   */
  const clearErrors = (field = null) => {
    if (field) {
      delete errors[field]
      delete touched[field]
    } else {
      Object.keys(errors).forEach(key => delete errors[key])
      Object.keys(touched).forEach(key => delete touched[key])
    }
  }

  /**
   * Set custom error for a field
   * @param {string} field - Field name
   * @param {string} message - Error message
   */
  const setError = (field, message) => {
    errors[field] = message
    touched[field] = true
  }

  /**
   * Set multiple errors at once
   * @param {Object} errorObj - Object with field names as keys and error messages as values
   */
  const setErrors = (errorObj) => {
    Object.keys(errorObj).forEach(field => {
      setError(field, errorObj[field])
    })
  }

  /**
   * Add or update validation rules
   * @param {string} field - Field name
   * @param {Object} fieldRules - Validation rules
   */
  const addRule = (field, fieldRules) => {
    rules[field] = fieldRules
  }

  /**
   * Add multiple rules at once
   * @param {Object} rulesObj - Object with field names as keys and rules as values
   */
  const addRules = (rulesObj) => {
    Object.keys(rulesObj).forEach(field => {
      rules[field] = rulesObj[field]
    })
  }

  /**
   * Get predefined validation rule by name
   * @param {string} ruleName - Name of the predefined rule
   * @returns {Object} Validation rule object
   */
  const getRule = (ruleName) => {
    return validationRules[ruleName] || null
  }

  /**
   * Check if a specific field has an error
   * @param {string} field - Field name
   * @returns {boolean} True if field has an error
   */
  const hasError = (field) => {
    return Boolean(errors[field])
  }

  /**
   * Check if a specific field has been touched
   * @param {string} field - Field name
   * @returns {boolean} True if field has been touched
   */
  const isTouched = (field) => {
    return Boolean(touched[field])
  }

  /**
   * Get error message for a specific field
   * @param {string} field - Field name
   * @returns {string|null} Error message or null
   */
  const getError = (field) => {
    return errors[field] || null
  }

  // Computed properties
  const isValid = computed(() => {
    return Object.keys(errors).length === 0
  })

  const hasErrors = computed(() => {
    return Object.keys(errors).length > 0
  })

  const errorCount = computed(() => {
    return Object.keys(errors).length
  })

  const touchedFields = computed(() => {
    return Object.keys(touched)
  })

  const errorFields = computed(() => {
    return Object.keys(errors)
  })

  /**
   * Reset form validation state
   */
  const reset = () => {
    clearErrors()
    isValidating.value = false
  }

  /**
   * Async validation helper
   * @param {Function} asyncValidator - Async validation function
   * @returns {Promise} Validation promise
   */
  const validateAsync = async (asyncValidator) => {
    isValidating.value = true
    try {
      const result = await asyncValidator()
      return result
    } finally {
      isValidating.value = false
    }
  }

  return {
    // State
    errors,
    touched,
    rules,
    isValidating,
    
    // Computed
    isValid,
    hasErrors,
    errorCount,
    touchedFields,
    errorFields,
    
    // Methods
    validate,
    validateField,
    validateAll,
    validateAsync,
    clearErrors,
    setError,
    setErrors,
    addRule,
    addRules,
    getRule,
    hasError,
    isTouched,
    getError,
    reset,
    
    // Predefined rules
    validationRules
  }
}