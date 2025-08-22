import { ref, computed, reactive } from 'vue'

/**
 * Authentication composable for LinkedIn-style auth system
 * Handles login, signup, and authentication state management
 */
export function useAuth() {
  // Authentication state
  const isLoading = ref(false)
  const error = ref(null)
  const user = ref(null)
  const isAuthenticated = ref(false)
  
  // Form submission states
  const loginLoading = ref(false)
  const signupLoading = ref(false)
  
  // Success states
  const loginSuccess = ref(false)
  const signupSuccess = ref(false)
  
  // Remember me functionality
  const rememberMe = ref(false)

  /**
   * Simulate API delay for realistic UX
   * @param {number} ms - Milliseconds to delay
   */
  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

  /**
   * Mock user database for demonstration
   */
  const mockUsers = reactive([
    {
      id: 1,
      email: 'demo@linkedin.com',
      password: 'password123',
      firstName: 'Demo',
      lastName: 'User',
      createdAt: new Date().toISOString()
    }
  ])

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid email
   */
  const isValidEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
    return emailRegex.test(email)
  }

  /**
   * Check if user exists in mock database
   * @param {string} email - User email
   * @returns {Object|null} User object or null
   */
  const findUserByEmail = (email) => {
    return mockUsers.find(user => user.email.toLowerCase() === email.toLowerCase()) || null
  }

  /**
   * Generate mock JWT token for demonstration
   * @param {Object} user - User object
   * @returns {string} Mock JWT token
   */
  const generateMockToken = (user) => {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
    const payload = btoa(JSON.stringify({ 
      id: user.id, 
      email: user.email, 
      exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
    }))
    const signature = btoa('mock-signature')
    return `${header}.${payload}.${signature}`
  }

  /**
   * Store authentication data in localStorage
   * @param {Object} user - User object
   * @param {string} token - JWT token
   * @param {boolean} remember - Whether to remember the user
   */
  const storeAuthData = (user, token, remember = false) => {
    const storage = remember ? localStorage : sessionStorage
    storage.setItem('auth_token', token)
    storage.setItem('auth_user', JSON.stringify(user))
  }

  /**
   * Clear authentication data from storage
   */
  const clearAuthData = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    sessionStorage.removeItem('auth_token')
    sessionStorage.removeItem('auth_user')
  }

  /**
   * Load authentication data from storage
   * @returns {Object|null} Auth data or null
   */
  const loadAuthData = () => {
    let token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
    let userData = localStorage.getItem('auth_user') || sessionStorage.getItem('auth_user')
    
    if (token && userData) {
      try {
        return {
          token,
          user: JSON.parse(userData)
        }
      } catch (e) {
        clearAuthData()
        return null
      }
    }
    return null
  }

  /**
   * Login user with email and password
   * @param {Object} credentials - Login credentials
   * @param {string} credentials.email - User email
   * @param {string} credentials.password - User password
   * @param {boolean} credentials.rememberMe - Remember user flag
   * @returns {Promise<Object>} Login result
   */
  const login = async (credentials) => {
    loginLoading.value = true
    error.value = null
    loginSuccess.value = false

    try {
      // Simulate API call delay
      await delay(1500)

      const { email, password, rememberMe: remember = false } = credentials

      // Validate input
      if (!email || !password) {
        throw new Error('Email and password are required')
      }

      if (!isValidEmail(email)) {
        throw new Error('Please enter a valid email address')
      }

      // Find user in mock database
      const foundUser = findUserByEmail(email)
      
      if (!foundUser) {
        throw new Error('We don\'t recognize this email. Try again or create an account.')
      }

      // Validate password
      if (foundUser.password !== password) {
        throw new Error('That\'s not the right password. Try again or request a new one.')
      }

      // Create user session
      const userSession = {
        id: foundUser.id,
        email: foundUser.email,
        firstName: foundUser.firstName,
        lastName: foundUser.lastName,
        fullName: `${foundUser.firstName} ${foundUser.lastName}`,
        loginAt: new Date().toISOString()
      }

      // Generate token
      const token = generateMockToken(userSession)

      // Store authentication data
      storeAuthData(userSession, token, remember)

      // Update state
      user.value = userSession
      isAuthenticated.value = true
      rememberMe.value = remember
      loginSuccess.value = true

      return {
        success: true,
        user: userSession,
        token,
        message: 'Login successful'
      }

    } catch (err) {
      error.value = err.message
      return {
        success: false,
        error: err.message
      }
    } finally {
      loginLoading.value = false
    }
  }

  /**
   * Register new user
   * @param {Object} userData - User registration data
   * @param {string} userData.firstName - User first name
   * @param {string} userData.lastName - User last name
   * @param {string} userData.email - User email
   * @param {string} userData.password - User password
   * @param {boolean} userData.agreeToTerms - Terms agreement flag
   * @returns {Promise<Object>} Signup result
   */
  const signup = async (userData) => {
    signupLoading.value = true
    error.value = null
    signupSuccess.value = false

    try {
      // Simulate API call delay
      await delay(2000)

      const { firstName, lastName, email, password, agreeToTerms } = userData

      // Validate required fields
      if (!firstName || !lastName || !email || !password) {
        throw new Error('All fields are required')
      }

      if (!agreeToTerms) {
        throw new Error('You must agree to the terms and conditions')
      }

      // Validate email format
      if (!isValidEmail(email)) {
        throw new Error('Please enter a valid email address')
      }

      // Check if user already exists
      const existingUser = findUserByEmail(email)
      if (existingUser) {
        throw new Error('An account with this email already exists. Try signing in instead.')
      }

      // Validate password strength
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long')
      }

      // Create new user
      const newUser = {
        id: mockUsers.length + 1,
        email: email.toLowerCase(),
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        createdAt: new Date().toISOString()
      }

      // Add to mock database
      mockUsers.push(newUser)

      // Create user session
      const userSession = {
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        fullName: `${newUser.firstName} ${newUser.lastName}`,
        signupAt: new Date().toISOString()
      }

      // Generate token
      const token = generateMockToken(userSession)

      // Store authentication data
      storeAuthData(userSession, token, false)

      // Update state
      user.value = userSession
      isAuthenticated.value = true
      signupSuccess.value = true

      return {
        success: true,
        user: userSession,
        token,
        message: 'Account created successfully'
      }

    } catch (err) {
      error.value = err.message
      return {
        success: false,
        error: err.message
      }
    } finally {
      signupLoading.value = false
    }
  }

  /**
   * Logout user and clear session
   */
  const logout = async () => {
    isLoading.value = true
    
    try {
      // Simulate API call
      await delay(500)
      
      // Clear authentication data
      clearAuthData()
      
      // Reset state
      user.value = null
      isAuthenticated.value = false
      rememberMe.value = false
      error.value = null
      loginSuccess.value = false
      signupSuccess.value = false
      
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Check if user is authenticated on app initialization
   */
  const checkAuth = () => {
    const authData = loadAuthData()
    
    if (authData) {
      user.value = authData.user
      isAuthenticated.value = true
      rememberMe.value = Boolean(localStorage.getItem('auth_token'))
    }
  }

  /**
   * Clear error state
   */
  const clearError = () => {
    error.value = null
  }

  /**
   * Clear success states
   */
  const clearSuccess = () => {
    loginSuccess.value = false
    signupSuccess.value = false
  }

  /**
   * Reset all auth state
   */
  const reset = () => {
    error.value = null
    loginSuccess.value = false
    signupSuccess.value = false
    loginLoading.value = false
    signupLoading.value = false
  }

  // Computed properties
  const isLoggedIn = computed(() => isAuthenticated.value && user.value !== null)
  
  const userDisplayName = computed(() => {
    return user.value ? user.value.fullName : ''
  })
  
  const userInitials = computed(() => {
    if (!user.value) return ''
    const first = user.value.firstName?.[0] || ''
    const last = user.value.lastName?.[0] || ''
    return (first + last).toUpperCase()
  })

  const hasError = computed(() => Boolean(error.value))
  
  const isProcessing = computed(() => loginLoading.value || signupLoading.value || isLoading.value)

  // Initialize auth state on composable creation
  checkAuth()

  return {
    // State
    isLoading,
    error,
    user,
    isAuthenticated,
    loginLoading,
    signupLoading,
    loginSuccess,
    signupSuccess,
    rememberMe,
    
    // Computed
    isLoggedIn,
    userDisplayName,
    userInitials,
    hasError,
    isProcessing,
    
    // Methods
    login,
    signup,
    logout,
    checkAuth,
    clearError,
    clearSuccess,
    reset,
    
    // Utilities (for testing/demo)
    mockUsers,
    findUserByEmail
  }
}