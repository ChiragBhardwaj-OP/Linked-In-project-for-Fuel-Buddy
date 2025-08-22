<template>
  <div class="dashboard-view">
    <header class="dashboard-header">
      <div class="header-content">
        <div class="logo-container">
          <img src="/logo.png" alt="Logo" class="custom-logo" />
        </div>
        
        <div class="user-info">
          <span class="welcome-text">Welcome, {{ userDisplayName }}!</span>
          <button @click="handleLogout" class="logout-button">
            Sign out
          </button>
        </div>
      </div>
    </header>

    <main class="dashboard-main">
      <div class="dashboard-content">
        <div class="success-message">
          <div class="success-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <h1 class="success-title">Authentication Successful!</h1>
          <p class="success-description">
            You have successfully {{ isNewUser ? 'created an account' : 'signed in' }} to the LinkedIn-style authentication demo.
          </p>
          
          <div class="demo-info">
            <h2>Demo Information</h2>
            <p>This is a demonstration of LinkedIn-style authentication pages built with Vue.js. In a real LinkedIn application, you would now see:</p>
            <ul>
              <li>Your personalized LinkedIn feed</li>
              <li>Professional network updates</li>
              <li>Job recommendations</li>
              <li>Learning opportunities</li>
              <li>Industry insights</li>
            </ul>
          </div>

          <div class="demo-actions">
            <button @click="goToLogin" class="demo-button secondary">
              Back to Login
            </button>
            <button @click="goToSignup" class="demo-button secondary">
              Back to Signup
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'

export default {
  name: 'DashboardView',
  setup() {
    const router = useRouter()
    const { user, logout, userDisplayName } = useAuth()

    const isNewUser = computed(() => {
      return user.value?.signupAt !== undefined
    })

    const handleLogout = async () => {
      await logout()
      router.push('/login')
    }

    const goToLogin = () => {
      handleLogout()
    }

    const goToSignup = () => {
      router.push('/signup')
    }

    onMounted(() => {
      // If no user is found, redirect to login
      if (!user.value) {
        router.push('/login')
      }
    })

    return {
      user,
      userDisplayName,
      isNewUser,
      handleLogout,
      goToLogin,
      goToSignup
    }
  }
}
</script>

<style scoped>
.dashboard-view {
  min-height: 100vh;
  background-color: var(--background-light);
}

.dashboard-header {
  background-color: var(--background-white);
  border-bottom: 1px solid var(--border-light);
  padding: var(--spacing-4) 0;
  box-shadow: var(--shadow-sm);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.custom-logo {
  height: 40px;
  width: auto;
  max-width: 200px;
  object-fit: contain;
}

.user-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
}

.welcome-text {
  font-size: var(--font-size-base);
  color: var(--text-primary);
  font-weight: var(--font-weight-medium);
}

.logout-button {
  background-color: transparent;
  color: var(--linkedin-blue);
  border: 1px solid var(--linkedin-blue);
  padding: var(--spacing-2) var(--spacing-4);
  border-radius: var(--border-radius-lg);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: var(--transition-fast);
}

.logout-button:hover {
  background-color: var(--linkedin-blue);
  color: var(--text-white);
}

.dashboard-main {
  padding: var(--spacing-8) var(--spacing-6);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 80px);
}

.dashboard-content {
  max-width: 600px;
  width: 100%;
}

.success-message {
  background-color: var(--background-white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-10);
  text-align: center;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-light);
}

.success-icon {
  width: 80px;
  height: 80px;
  background-color: var(--success-color);
  color: var(--text-white);
  border-radius: var(--border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-6);
}

.success-title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-4);
}

.success-description {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-8);
  line-height: var(--line-height-relaxed);
}

.demo-info {
  background-color: var(--background-light);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-6);
  margin-bottom: var(--spacing-8);
  text-align: left;
}

.demo-info h2 {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-3);
}

.demo-info p {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-3);
  line-height: var(--line-height-relaxed);
}

.demo-info ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.demo-info li {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  padding: var(--spacing-1) 0;
  position: relative;
  padding-left: var(--spacing-6);
}

.demo-info li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--success-color);
  font-weight: var(--font-weight-bold);
}

.demo-actions {
  display: flex;
  gap: var(--spacing-4);
  justify-content: center;
  flex-wrap: wrap;
}

.demo-button {
  padding: var(--spacing-3) var(--spacing-6);
  border-radius: var(--border-radius-lg);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: var(--transition-fast);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 120px;
}

.demo-button.secondary {
  background-color: transparent;
  color: var(--linkedin-blue);
  border: 1px solid var(--linkedin-blue);
}

.demo-button.secondary:hover {
  background-color: var(--linkedin-blue);
  color: var(--text-white);
}

/* Responsive Design */
@media (max-width: 767px) {
  .header-content {
    padding: 0 var(--spacing-4);
    flex-direction: column;
    gap: var(--spacing-3);
  }
  
  .user-info {
    flex-direction: column;
    gap: var(--spacing-2);
  }
  
  .dashboard-main {
    padding: var(--spacing-4);
  }
  
  .success-message {
    padding: var(--spacing-6);
  }
  
  .success-title {
    font-size: var(--font-size-2xl);
  }
  
  .success-description {
    font-size: var(--font-size-base);
  }
  
  .demo-actions {
    flex-direction: column;
  }
  
  .demo-button {
    width: 100%;
  }
}

/* Animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.success-message {
  animation: fadeInUp 0.6s ease-out;
}
</style>