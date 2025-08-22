<template>
  <div class="signup-view">
    <!-- Header Section -->
    <header class="signup-header">
      <div class="header-content">
        <!-- Custom Logo -->
        <div class="logo-container">
          <img src="/logo.png" alt="Logo" class="custom-logo" />
        </div>
        
        <!-- Header Navigation -->
        <nav class="header-nav">
          <router-link to="/login" class="nav-link">
            Already on LinkedIn? Sign in
          </router-link>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="signup-main">
      <div class="signup-container">
        <!-- Welcome Section -->
        <div class="welcome-section">
          <h1 class="welcome-title">Make the most of your professional life</h1>
          <p class="welcome-subtitle">Join the world's largest professional network</p>
        </div>

        <!-- Signup Form -->
        <div class="form-container">
          <SignupForm />
        </div>

        <!-- Benefits Section -->
        <div class="benefits-section">
          <div class="benefits-grid">
            <div class="benefit-item">
              <div class="benefit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div class="benefit-content">
                <h3 class="benefit-title">Connect with people who can help</h3>
                <p class="benefit-description">Find people you know, discover new connections, and build your professional network.</p>
              </div>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <div class="benefit-content">
                <h3 class="benefit-title">Learn the skills you need to succeed</h3>
                <p class="benefit-description">Choose from thousands of courses, get personalized recommendations, and learn at your own pace.</p>
              </div>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"/>
                </svg>
              </div>
              <div class="benefit-content">
                <h3 class="benefit-title">Get noticed by the right people</h3>
                <p class="benefit-description">Build your professional brand and get discovered by recruiters and hiring managers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="signup-footer">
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
import SignupForm from '../components/auth/SignupForm.vue'

export default {
  name: 'SignupView',
  components: {
    SignupForm
  },
  mounted() {
    // Set page title
    document.title = 'Sign Up - Authentication Demo'
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Join LinkedIn to connect with people who can help you discover inside connections to recommended job candidates, industry experts, and business partners.')
    } else {
      const meta = document.createElement('meta')
      meta.name = 'description'
      meta.content = 'Join LinkedIn to connect with people who can help you discover inside connections to recommended job candidates, industry experts, and business partners.'
      document.getElementsByTagName('head')[0].appendChild(meta)
    }
  }
}
</script>

<style scoped>
.signup-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--background-white);
}

/* Header Styles */
.signup-header {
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

.header-nav {
  display: flex;
  align-items: center;
}

.nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  transition: var(--transition-fast);
  padding: var(--spacing-2) var(--spacing-4);
  border-radius: var(--border-radius-lg);
}

.nav-link:hover {
  color: var(--linkedin-blue);
  background-color: var(--background-light);
}

/* Main Content */
.signup-main {
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: var(--spacing-8) var(--spacing-6);
  background: linear-gradient(135deg, var(--background-light) 0%, var(--background-white) 100%);
}

.signup-container {
  width: 100%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: var(--spacing-12);
  align-items: start;
}

/* Welcome Section */
.welcome-section {
  padding-top: var(--spacing-8);
}

.welcome-title {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-light);
  color: var(--text-primary);
  margin-bottom: var(--spacing-4);
  line-height: var(--line-height-tight);
}

.welcome-subtitle {
  font-size: var(--font-size-xl);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-8);
  line-height: var(--line-height-normal);
}

/* Form Container */
.form-container {
  background-color: var(--background-white);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-lg);
  padding: var(--spacing-8);
  border: 1px solid var(--border-light);
}

/* Benefits Section */
.benefits-section {
  padding-top: var(--spacing-6);
}

.benefits-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
}

.benefit-item {
  display: flex;
  gap: var(--spacing-4);
  align-items: flex-start;
}

.benefit-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  background-color: var(--linkedin-blue);
  color: var(--text-white);
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.benefit-content {
  flex: 1;
}

.benefit-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
  line-height: var(--line-height-tight);
}

.benefit-description {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
  margin: 0;
}

/* Footer Styles */
.signup-footer {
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
@media (max-width: 1023px) {
  .signup-container {
    grid-template-columns: 1fr;
    gap: var(--spacing-8);
    max-width: 500px;
  }
  
  .welcome-section {
    text-align: center;
    padding-top: 0;
  }
  
  .benefits-section {
    order: 3;
  }
  
  .form-container {
    order: 2;
  }
}

@media (max-width: 767px) {
  .signup-main {
    padding: var(--spacing-4);
    align-items: flex-start;
    padding-top: var(--spacing-6);
  }
  
  .signup-container {
    max-width: 100%;
    gap: var(--spacing-6);
  }
  
  .form-container {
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
    font-size: var(--font-size-lg);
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
  
  .nav-link {
    font-size: var(--font-size-xs);
    padding: var(--spacing-1) var(--spacing-2);
  }
  
  .benefits-grid {
    gap: var(--spacing-6);
  }
  
  .benefit-item {
    gap: var(--spacing-3);
  }
  
  .benefit-icon {
    width: 40px;
    height: 40px;
  }
  
  .benefit-title {
    font-size: var(--font-size-base);
  }
  
  .benefit-description {
    font-size: var(--font-size-sm);
  }
}

@media (max-width: 480px) {
  .signup-main {
    padding: var(--spacing-2);
  }
  
  .form-container {
    padding: var(--spacing-4);
  }
  
  .welcome-section {
    margin-bottom: var(--spacing-4);
  }
  
  .footer-links {
    flex-direction: column;
    gap: var(--spacing-3);
  }
  
  .header-nav {
    display: none; /* Hide on very small screens */
  }
}

/* Large screen adjustments */
@media (min-width: 1200px) {
  .signup-main {
    padding: var(--spacing-12) var(--spacing-6);
  }
  
  .signup-container {
    max-width: 1100px;
    gap: var(--spacing-16);
  }
  
  .form-container {
    padding: var(--spacing-10);
  }
  
  .welcome-title {
    font-size: var(--font-size-5xl);
  }
  
  .welcome-subtitle {
    font-size: var(--font-size-2xl);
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

.form-container {
  animation: fadeInUp 0.6s ease-out;
}

.benefit-item {
  animation: fadeInUp 0.6s ease-out;
}

.benefit-item:nth-child(2) {
  animation-delay: 0.1s;
}

.benefit-item:nth-child(3) {
  animation-delay: 0.2s;
}

/* Focus management for accessibility */
.signup-view:focus-within .form-container {
  box-shadow: var(--shadow-lg), 0 0 0 2px var(--linkedin-blue-light);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .form-container {
    border: 2px solid var(--text-primary);
  }
  
  .welcome-title {
    color: var(--text-primary);
  }
  
  .benefit-icon {
    border: 2px solid var(--text-primary);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .form-container,
  .benefit-item {
    animation: none;
  }
  
  * {
    transition: none !important;
  }
}
</style>