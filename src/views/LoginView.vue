<template>
  <div class="login-view">
    <!-- Header Section -->
    <header class="login-header">
      <div class="header-content">
        <!-- Custom Logo -->
        <div class="logo-container">
          <img src="/logo.png" alt="Logo" class="custom-logo" />
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="login-main">
      <div class="login-container">
        <!-- Welcome Section -->
        <div class="welcome-section">
          <h1 class="welcome-title">Sign in</h1>
          <p class="welcome-subtitle">Stay updated on your professional world</p>
        </div>

        <!-- Login Form -->
        <div class="form-container">
          <LoginForm />
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="login-footer">
      <div class="footer-content">
        <div class="footer-links">
          <a href="#" class="footer-link">About</a>
          <a href="#" class="footer-link">Accessibility</a>
          <a href="#" class="footer-link">Help Center</a>
          <a href="#" class="footer-link">Privacy & Terms</a>
          <a href="#" class="footer-link">Ad Choices</a>
          <a href="#" class="footer-link">Advertising</a>
          <a href="#" class="footer-link">Business Services</a>
          <a href="#" class="footer-link">Get the LinkedIn app</a>
          <a href="#" class="footer-link">More</a>
        </div>
        <div class="footer-copyright">
          <span class="linkedin-text">LinkedIn</span>
          <span class="copyright-text">© 2024</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import LoginForm from '../components/auth/LoginForm.vue'

export default {
  name: 'LoginView',
  components: {
    LoginForm
  },
  mounted() {
    // Set page title
    document.title = 'Login - Authentication Demo'
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Access knowledge, insights and opportunities. Join over 900 million professionals on LinkedIn.')
    } else {
      const meta = document.createElement('meta')
      meta.name = 'description'
      meta.content = 'Access knowledge, insights and opportunities. Join over 900 million professionals on LinkedIn.'
      document.getElementsByTagName('head')[0].appendChild(meta)
    }
  }
}
</script>

<style scoped>
.login-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--background-white);
}

/* Header Styles */
.login-header {
  background-color: var(--background-white);
  border-bottom: 1px solid var(--border-light);
  padding: var(--spacing-4) 0;
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-container {
  display: flex;
  align-items: center;
}

.custom-logo {
  height: 40px;
  width: auto;
  max-width: 200px;
  object-fit: contain;
}

/* Main Content */
.login-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-8) var(--spacing-6);
  background: linear-gradient(135deg, var(--background-light) 0%, var(--background-white) 100%);
}

.login-container {
  width: 100%;
  max-width: 400px;
  background-color: var(--background-white);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-lg);
  padding: var(--spacing-8);
  border: 1px solid var(--border-light);
}

/* Welcome Section */
.welcome-section {
  text-align: center;
  margin-bottom: var(--spacing-8);
}

.welcome-title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-light);
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
  line-height: var(--line-height-tight);
}

.welcome-subtitle {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  margin-bottom: 0;
  line-height: var(--line-height-normal);
}

/* Form Container */
.form-container {
  width: 100%;
}

/* Footer Styles */
.login-footer {
  background-color: var(--background-white);
  border-top: 1px solid var(--border-light);
  padding: var(--spacing-6) 0;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-6);
  text-align: center;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-4);
}

.footer-link {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition-fast);
}

.footer-link:hover {
  color: var(--linkedin-blue);
  text-decoration: underline;
}

.footer-copyright {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.linkedin-text {
  font-weight: var(--font-weight-semibold);
  color: var(--linkedin-blue);
}

.copyright-text {
  color: var(--text-muted);
}

/* Responsive Design */
@media (max-width: 767px) {
  .login-main {
    padding: var(--spacing-4);
    align-items: flex-start;
    padding-top: var(--spacing-8);
  }
  
  .login-container {
    max-width: 100%;
    padding: var(--spacing-6);
    box-shadow: none;
    border: none;
    border-radius: 0;
    background-color: transparent;
  }
  
  .welcome-title {
    font-size: var(--font-size-3xl);
  }
  
  .welcome-subtitle {
    font-size: var(--font-size-sm);
  }
  
  .header-content {
    padding: 0 var(--spacing-4);
  }
  
  .footer-content {
    padding: 0 var(--spacing-4);
  }
  
  .footer-links {
    gap: var(--spacing-2);
    font-size: var(--font-size-xs);
  }
  
  .footer-link {
    font-size: var(--font-size-xs);
  }
  
  .footer-copyright {
    font-size: var(--font-size-xs);
  }
}

@media (max-width: 480px) {
  .login-main {
    padding: var(--spacing-2);
  }
  
  .login-container {
    padding: var(--spacing-4);
  }
  
  .welcome-section {
    margin-bottom: var(--spacing-6);
  }
  
  .footer-links {
    flex-direction: column;
    gap: var(--spacing-3);
  }
}

/* Tablet adjustments */
@media (min-width: 768px) and (max-width: 1023px) {
  .login-main {
    padding: var(--spacing-6);
  }
  
  .login-container {
    max-width: 450px;
  }
}

/* Large screen adjustments */
@media (min-width: 1200px) {
  .login-main {
    padding: var(--spacing-12) var(--spacing-6);
  }
  
  .login-container {
    max-width: 420px;
    padding: var(--spacing-10);
  }
  
  .welcome-title {
    font-size: var(--font-size-5xl);
  }
}

/* Animation for page load */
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

.login-container {
  animation: fadeInUp 0.6s ease-out;
}

/* Focus management for accessibility */
.login-view:focus-within .login-container {
  box-shadow: var(--shadow-lg), 0 0 0 2px var(--linkedin-blue-light);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .login-container {
    border: 2px solid var(--text-primary);
  }
  
  .welcome-title {
    color: var(--text-primary);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .login-container {
    animation: none;
  }
  
  * {
    transition: none !important;
  }
}
</style>