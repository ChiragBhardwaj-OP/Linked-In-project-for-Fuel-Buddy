<template>
  <div id="app">
    <router-view v-slot="{ Component, route }">
      <transition 
        :name="getTransitionName(route)" 
        mode="out-in"
        appear
      >
        <component :is="Component" :key="route.path" />
      </transition>
    </router-view>
  </div>
</template>

<script>
import { useRoute } from 'vue-router'

export default {
  name: 'App',
  setup() {
    const route = useRoute()

    // Determine transition name based on route
    const getTransitionName = (currentRoute) => {
      // Use different transitions for different route types
      if (currentRoute.name === 'login' || currentRoute.name === 'signup') {
        return 'page'
      } else if (currentRoute.name === 'dashboard') {
        return 'fade'
      } else if (currentRoute.name === 'not-found') {
        return 'slide'
      }
      return 'fade'
    }

    return {
      getTransitionName
    }
  }
}
</script>

<style>
#app {
  min-height: 100vh;
  background-color: var(--background-light);
}

/* Route-specific styling */
.route-login,
.route-signup {
  background-color: var(--background-white);
}

.route-dashboard {
  background-color: var(--background-light);
}

.route-not-found {
  background: linear-gradient(135deg, var(--background-light) 0%, var(--background-white) 100%);
}

/* Ensure smooth transitions */
.router-view-container {
  position: relative;
  width: 100%;
  min-height: 100vh;
}

/* Loading state for route transitions */
.route-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: var(--background-white);
}

/* Accessibility improvements */
@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active,
  .fade-enter-active,
  .fade-leave-active,
  .slide-enter-active,
  .slide-leave-active {
    transition: none !important;
  }
}

/* Focus management during transitions */
.page-enter-active,
.fade-enter-active,
.slide-enter-active {
  outline: none;
}

/* Ensure proper z-index during transitions */
.page-enter-active,
.page-leave-active,
.fade-enter-active,
.fade-leave-active,
.slide-enter-active,
.slide-leave-active {
  position: relative;
  z-index: 1;
}
</style>