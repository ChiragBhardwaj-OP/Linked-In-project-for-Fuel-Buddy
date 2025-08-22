<template>
  <div 
    class="loading-spinner" 
    :class="spinnerClasses"
    :aria-label="ariaLabel"
    role="status"
  >
    <svg 
      class="spinner-svg" 
      :width="svgSize" 
      :height="svgSize" 
      viewBox="0 0 24 24" 
      fill="none"
    >
      <circle
        class="spinner-track"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
        opacity="0.25"
      />
      <circle
        class="spinner-fill"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
        stroke-linecap="round"
        stroke-dasharray="62.83"
        stroke-dashoffset="62.83"
      />
    </svg>
    
    <!-- Optional loading text -->
    <span v-if="showText" class="spinner-text">
      {{ text }}
    </span>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'LoadingSpinner',
  props: {
    size: {
      type: String,
      default: 'md',
      validator: (value) => ['xs', 'sm', 'md', 'lg', 'xl'].includes(value)
    },
    color: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary', 'white', 'current'].includes(value)
    },
    text: {
      type: String,
      default: 'Loading...'
    },
    showText: {
      type: Boolean,
      default: false
    },
    inline: {
      type: Boolean,
      default: false
    },
    centered: {
      type: Boolean,
      default: false
    }
  },
  setup(props) {
    // Size mappings for the spinner
    const sizeMap = {
      xs: 12,
      sm: 16,
      md: 20,
      lg: 24,
      xl: 32
    }

    // Compute SVG size
    const svgSize = computed(() => sizeMap[props.size])

    // Compute spinner classes
    const spinnerClasses = computed(() => [
      `spinner--${props.size}`,
      `spinner--${props.color}`,
      {
        'spinner--inline': props.inline,
        'spinner--centered': props.centered,
        'spinner--with-text': props.showText
      }
    ])

    // Compute aria label
    const ariaLabel = computed(() => {
      return props.showText ? props.text : 'Loading'
    })

    return {
      svgSize,
      spinnerClasses,
      ariaLabel
    }
  }
}
</script>

<style scoped>
.loading-spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
}

.spinner--inline {
  display: inline-flex;
}

.spinner--centered {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.spinner--with-text {
  flex-direction: column;
  gap: var(--spacing-3);
}

/* Size variants */
.spinner--xs {
  font-size: var(--font-size-xs);
}

.spinner--sm {
  font-size: var(--font-size-sm);
}

.spinner--md {
  font-size: var(--font-size-base);
}

.spinner--lg {
  font-size: var(--font-size-lg);
}

.spinner--xl {
  font-size: var(--font-size-xl);
}

/* Color variants */
.spinner--primary {
  color: var(--linkedin-blue);
}

.spinner--secondary {
  color: var(--text-secondary);
}

.spinner--white {
  color: var(--text-white);
}

.spinner--current {
  color: currentColor;
}

/* SVG spinner */
.spinner-svg {
  display: block;
  animation: spin 1s linear infinite;
}

.spinner-track {
  opacity: 0.25;
}

.spinner-fill {
  animation: dash 1.5s ease-in-out infinite;
  transform-origin: center;
}

/* Loading text */
.spinner-text {
  font-size: inherit;
  font-weight: var(--font-weight-medium);
  color: currentColor;
  text-align: center;
  white-space: nowrap;
}

/* Animations */
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes dash {
  0% {
    stroke-dasharray: 1, 150;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -124;
  }
}

/* Accessibility - Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  .spinner-svg {
    animation: none;
  }
  
  .spinner-fill {
    animation: none;
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -35;
  }
}

/* Button spinner variant - for use inside buttons */
.loading-spinner.button-spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* Overlay spinner - for full page loading */
.loading-spinner.overlay-spinner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.8);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Card spinner - for loading states in cards */
.loading-spinner.card-spinner {
  padding: var(--spacing-8);
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Pulse animation variant */
.loading-spinner.pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* LinkedIn-style dots spinner variant */
.loading-spinner.dots-spinner .spinner-svg {
  display: none;
}

.loading-spinner.dots-spinner::after {
  content: '';
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid currentColor;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 1s linear infinite;
}

/* Responsive adjustments */
@media (max-width: 767px) {
  .spinner--lg {
    font-size: var(--font-size-base);
  }
  
  .spinner--xl {
    font-size: var(--font-size-lg);
  }
}
</style>