import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import SignupView from '../views/SignupView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: {
        title: 'Login - Authentication Demo',
        description: 'Sign in to your account to access the application.',
        requiresGuest: true // Only accessible when not authenticated
      }
    },
    {
      path: '/signup',
      name: 'signup', 
      component: SignupView,
      meta: {
        title: 'Sign Up - Authentication Demo',
        description: 'Create a new account to get started with the application.',
        requiresGuest: true // Only accessible when not authenticated
      }
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: {
        title: 'Dashboard - Authentication Demo',
        description: 'Welcome to your dashboard',
        requiresAuth: true // Only accessible when authenticated
      }
    },
    // Catch-all route for 404 errors
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        title: 'Page Not Found - Authentication Demo',
        description: 'The page you are looking for does not exist.'
      }
    }
  ],
  // Scroll behavior for better UX
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Navigation guards
router.beforeEach((to, from, next) => {
  // Check authentication status
  const isAuthenticated = checkAuthStatus()
  
  // Handle routes that require authentication
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({
      name: 'login',
      query: { redirect: to.fullPath } // Save intended destination
    })
    return
  }
  
  // Handle routes that require guest status (login/signup)
  if (to.meta.requiresGuest && isAuthenticated) {
    next({ name: 'dashboard' })
    return
  }
  
  // Set page title
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  // Set meta description
  if (to.meta.description) {
    updateMetaDescription(to.meta.description)
  }
  
  next()
})

// After navigation hook for analytics, etc.
router.afterEach((to, from) => {
  // Track page views (in a real app, this would send to analytics)
  console.log(`Navigated from ${from.name || 'unknown'} to ${to.name || 'unknown'}`)
})

/**
 * Check if user is authenticated
 * @returns {boolean} Authentication status
 */
function checkAuthStatus() {
  // Check both localStorage and sessionStorage for auth token
  const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
  
  if (!token) {
    return false
  }
  
  try {
    // In a real app, you would validate the token with your backend
    // For demo purposes, we'll do basic token structure validation
    const parts = token.split('.')
    if (parts.length !== 3) {
      clearAuthData()
      return false
    }
    
    // Check if token is expired (basic check for demo)
    const payload = JSON.parse(atob(parts[1]))
    if (payload.exp && payload.exp < Date.now()) {
      clearAuthData()
      return false
    }
    
    return true
  } catch (error) {
    clearAuthData()
    return false
  }
}

/**
 * Clear authentication data from storage
 */
function clearAuthData() {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('auth_user')
  sessionStorage.removeItem('auth_token')
  sessionStorage.removeItem('auth_user')
}

/**
 * Update meta description tag
 * @param {string} description - New description
 */
function updateMetaDescription(description) {
  let metaDescription = document.querySelector('meta[name="description"]')
  
  if (metaDescription) {
    metaDescription.setAttribute('content', description)
  } else {
    metaDescription = document.createElement('meta')
    metaDescription.name = 'description'
    metaDescription.content = description
    document.getElementsByTagName('head')[0].appendChild(metaDescription)
  }
}

export default router