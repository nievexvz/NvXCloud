<template>
    <!-- Floating Action Button -->
    <div class="fixed bottom-6 right-6 z-50">
        <!-- Quick Actions Menu -->
        <transition-group name="slide-up">
            <!-- Quick Actions -->
            <div v-for="action in quickActions" :key="`action-${action.name}`" 
                 v-show="isOpen"
                 class="flex items-center justify-end mb-3">
                <span class="mr-3 px-3 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-lg shadow-lg border dark:border-gray-700 max-w-xs text-right">
                    {{ action.description }}
                </span>
                <button
                    @click="handleAction(action.action)"
                    class="w-12 h-12 rounded-full text-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
                    :class="action.color"
                    :title="action.name"
                >
                    <i :class="action.icon"></i>
                </button>
            </div>

            <!-- Service Links -->
            <div v-for="link in serviceLinks" :key="`service-${link.name}`" 
                 v-show="isOpen"
                 class="flex items-center justify-end mb-3">
                <span class="mr-3 px-3 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-lg shadow-lg border dark:border-gray-700 max-w-xs text-right">
                    {{ link.badge }}
                </span>
                <a
                    :href="link.url"
                    target="_blank"
                    class="w-12 h-12 rounded-full text-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
                    :class="link.color"
                    :title="link.name"
                >
                    <i :class="link.icon"></i>
                </a>
            </div>

            <!-- Primary Links -->
            <div v-for="link in primaryLinks" :key="`primary-${link.name}`" 
                 v-show="isOpen"
                 class="flex items-center justify-end mb-3">
                <span class="mr-3 px-3 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-lg shadow-lg border dark:border-gray-700 max-w-xs text-right">
                    {{ link.badge }}
                </span>
                <a
                    :href="link.url"
                    target="_blank"
                    class="w-12 h-12 rounded-full text-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
                    :class="link.color"
                    :title="link.name"
                >
                    <i :class="link.icon"></i>
                </a>
            </div>
        </transition-group>

        <!-- Main FAB Button -->
        <button
            @click="toggleMenu"
            class="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-700"
            :class="isOpen ? 'rotate-45' : 'hover:scale-110'"
            aria-label="Quick Actions Menu"
        >
            <i :class="isOpen ? 'fas fa-times' : 'fas fa-plus'" class="text-lg transition-transform"></i>
        </button>
    </div>
</template>

<script>
import { quickLinksConfig } from '../config/quickLinks.js'

export default {
    name: 'FloatingActionButton',
    props: {
        isDark: Boolean
    },
    emits: ['toggleDarkMode'],
    data() {
        return {
            isOpen: false,
            primaryLinks: quickLinksConfig.primaryLinks,
            serviceLinks: quickLinksConfig.serviceLinks,
            quickActions: quickLinksConfig.quickActions
        }
    },
    methods: {
        toggleMenu() {
            this.isOpen = !this.isOpen
        },

        handleAction(action) {
            switch (action) {
                case 'copyUrl':
                    this.copyCurrentUrl()
                    break
                case 'toggleDark':
                    this.$emit('toggleDarkMode')
                    break
                case 'refresh':
                    window.location.reload()
                    break
            }
            this.isOpen = false
        },

        copyCurrentUrl() {
            const url = window.location.href
            navigator.clipboard.writeText(url).then(() => {
                this.showToast('URL disalin ke clipboard!')
            }).catch(() => {
                // Fallback untuk browser lama
                const textArea = document.createElement('textarea')
                textArea.value = url
                document.body.appendChild(textArea)
                textArea.select()
                document.execCommand('copy')
                document.body.removeChild(textArea)
                this.showToast('URL disalin!')
            })
        },

        showToast(message) {
            // Simple toast notification
            const toast = document.createElement('div')
            toast.className = 'fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg z-50'
            toast.textContent = message
            document.body.appendChild(toast)

            setTimeout(() => {
                document.body.removeChild(toast)
            }, 2000)
        },

        handleClickOutside(event) {
            if (!this.$el.contains(event.target)) {
                this.isOpen = false
            }
        }
    },

    mounted() {
        document.addEventListener('click', this.handleClickOutside)
    },

    beforeUnmount() {
        document.removeEventListener('click', this.handleClickOutside)
    }
}
</script>

<style scoped>
.slide-up-enter-active {
    animation: slideUp 0.3s ease-out;
}

.slide-up-leave-active {
    animation: slideUp 0.2s ease-in reverse;
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px) scale(0.8);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.rotate-45 {
    transform: rotate(45deg);
}
</style>
