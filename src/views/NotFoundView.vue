<template>
  <div class="not-found-view">
    <div class="not-found-container">
      <div class="error-content">
        <!-- Custom Logo -->
        <div class="logo-container">
          <img src="/logo.png" alt="Logo" class="custom-logo" />
        </div>

        <!-- 404 Error -->
        <div class="error-number">404</div>
        
        <!-- Error Message -->
        <h1 class="error-title">Page not found</h1>
        <p class="error-description">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <!-- Action Buttons -->
        <div class="error-actions">
          <router-link to="/login" class="action-button primary">
            Go to Login
          </router-link>
          <button @click="goBack" class="action-button secondary">
            Go Back
          </button>
        </div>

        <!-- Help Links -->
        <div class="help-links">
          <a href="#" class="help-link">Help Center</a>
          <span class="separator">•</span>
          <a href="#" class="help-link">Contact Support</a>
          <span class="separator">•</span>
          <a href="#" class="help-link">About LinkedIn</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'NotFoundView',
  setup() {
    const router = useRouter()

    const goBack = () => {
      // Go back in history, or to login if no history
      if (window.history.length > 1) {
        router.go(-1)
      } else {
        router.push('/login')
      }
    }

    return {
      goBack
    }
  }
}
</script>

<style scoped>
.not-found-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--background-light) 0%, var(--background-white) 100%);
  padding: var(--spacing-6);
}

.not-found-container {
  max-width: 500px;
  width: 100%;
  text-align: center;
}

.error-content {
  background-color: var(--background-white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-10);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-light);
}

.logo-container {
  margin-bottom: var(--spacing-8);
}

.custom-logo {
  height: 40px;
  width: auto;
  max-width: 200px;
  object-fit: contain;
}

.error-number {
  font-size: 120px;
  font-weight: var(--font-weight-bold);
  color: var(--linkedin-blue);
  line-height: 1;
  margin-bottom: var(--spacing-4);
  opacity: 0.8;
}

.error-title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-4);
  line-height: var(--line-height-tight);
}

.error-description {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-8);
  line-height: var(--line-height-relaxed);
}

.error-actions {
  display: flex;
  gap: var(--spacing-4);
  justify-content: center;
  margin-bottom: var(--spacing-8);
  flex-wrap: wrap;
}

.action-button {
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
  border: none;
}

.action-button.primary {
  background-color: var(--linkedin-blue);
  color: var(--text-white);
}

.action-button.primary:hover {
  background-color: var(--linkedin-blue-hover);
}

.action-button.secondary {
  background-color: transparent;
  color: var(--linkedin-blue);
  border: 1px solid var(--linkedin-blue);
}

.action-button.secondary:hover {
  background-color: var(--linkedin-blue);
  color: var(--text-white);
}

.help-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
  flex-wrap: wrap;
}

.help-link {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition-fast);
}

.help-link:hover {
  color: var(--linkedin-blue);
  text-decoration: underline;
}

.separator {
  color: var(--text-muted);
  font-size: var(--font-size-sm);
}

/* Responsive Design */
@media (max-width: 767px) {
  .not-found-view {
    padding: var(--spacing-4);
  }
  
  .error-content {
    padding: var(--spacing-6);
  }
  
  .error-number {
    font-size: 80px;
  }
  
  .error-title {
    font-size: var(--font-size-2xl);
  }
  
  .error-description {
    font-size: var(--font-size-base);
  }
  
  .error-actions {
    flex-direction: column;
  }
  
  .action-button {
    width: 100%;
  }
  
  .help-links {
    flex-direction: column;
    gap: var(--spacing-2);
  }
  
  .separator {
    display: none;
  }
}

@media (max-width: 480px) {
  .error-content {
    padding: var(--spacing-4);
  }
  
  .error-number {
    font-size: 60px;
  }
  
  .logo-container {
    margin-bottom: var(--spacing-6);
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

.error-content {
  animation: fadeInUp 0.6s ease-out;
}

/* Focus management */
.action-button:focus {
  outline: 2px solid var(--linkedin-blue-light);
  outline-offset: 2px;
}

.help-link:focus {
  outline: 2px solid var(--linkedin-blue);
  outline-offset: 2px;
}
</style>