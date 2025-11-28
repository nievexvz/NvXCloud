<template>
    <div :class="isDark ? 'dark' : 'light'" class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <!-- Fixed Navigation Bar -->
        <nav class="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700 z-40 transition-colors duration-300">
            <div class="container mx-auto px-4 sm:px-6 py-3">
                <div class="flex items-center justify-between">
                    <!-- Logo & Brand -->
                    <div class="flex items-center space-x-3">
                        <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
                            <i class="fas fa-cloud text-white text-lg"></i>
                        </div>
                        <div>
                            <h1 class="text-xl font-bold text-gray-800 dark:text-white">NVXCloud</h1>
                            <p class="text-xs text-gray-600 dark:text-gray-400">shinai.my.id</p>
                        </div>
                    </div>

                    <!-- Right Section -->
                    <div class="flex items-center space-x-4">
                        <!-- Status Badge -->
                        <div class="hidden sm:flex items-center space-x-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
                            <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span class="text-sm font-medium text-green-800 dark:text-green-400">Online</span>
                        </div>

                        <!-- Theme Toggle -->
                        <button
                            @click="toggleDarkMode"
                            class="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            aria-label="Toggle dark mode"
                        >
                            <i :class="isDark ? 'fas fa-sun' : 'fas fa-moon'"></i>
                        </button>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Main Content -->
        <main class="pt-16 pb-8"> <!-- Padding for fixed nav -->
            <div class="container mx-auto px-4 sm:px-6">
                <!-- Hero Section -->
                <section class="text-center py-12">
                    <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Short URLs dengan
                        <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            shinai.my.id
                        </span>
                    </h1>
                    <p class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
                        Buat URL pendek dan upload file dengan domain yang rapi dan mudah diingat
                    </p>

                    <!-- Example URLs -->
                    <div class="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm">
                        <div class="text-center">
                            <div class="font-mono bg-white dark:bg-gray-800 px-4 py-3 rounded-lg border dark:border-gray-700 shadow-sm">
                                <span class="text-green-600 dark:text-green-400">shinai.my.id/</span>
                                <span class="text-blue-600 dark:text-blue-400">GuH3y.png</span>
                            </div>
                            <p class="text-gray-500 dark:text-gray-400 mt-2">CDN File URL</p>
                        </div>
                        <div class="text-gray-400 dark:text-gray-600">
                            <i class="fas fa-arrow-right text-xl"></i>
                        </div>
                        <div class="text-center">
                            <div class="font-mono bg-white dark:bg-gray-800 px-4 py-3 rounded-lg border dark:border-gray-700 shadow-sm">
                                <span class="text-green-600 dark:text-green-400">shinai.my.id/r/</span>
                                <span class="text-purple-600 dark:text-purple-400">bHegb7</span>
                            </div>
                            <p class="text-gray-500 dark:text-gray-400 mt-2">Short URL</p>
                        </div>
                    </div>
                </section>

                <!-- Features Grid -->
                <section class="grid md:grid-cols-3 gap-6 mb-12">
                    <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border dark:border-gray-700 transition-transform hover:scale-105">
                        <div class="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                            <i class="fas fa-cloud-upload-alt text-white text-xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Upload File</h3>
                        <p class="text-gray-600 dark:text-gray-300 text-sm">
                            Upload file hingga 25MB ke GitHub CDN dengan URL pendek
                        </p>
                    </div>

                    <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border dark:border-gray-700 transition-transform hover:scale-105">
                        <div class="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                            <i class="fas fa-link text-white text-xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Short URLs</h3>
                        <p class="text-gray-600 dark:text-gray-300 text-sm">
                            Buat URL pendek dari link panjang dengan custom ID
                        </p>
                    </div>

                    <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border dark:border-gray-700 transition-transform hover:scale-105">
                        <div class="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                            <i class="fas fa-qrcode text-white text-xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">QR Codes</h3>
                        <p class="text-gray-600 dark:text-gray-300 text-sm">
                            Generate dan download QR code untuk URL yang dibuat
                        </p>
                    </div>
                </section>

                <!-- Main Action Sections -->
                <section class="grid lg:grid-cols-2 gap-8 mb-12">
                    <FileUpload :isDark="isDark" @fileUploaded="onFileUploaded" />
                    <UrlShortener :isDark="isDark" @urlCreated="onUrlCreated" />
                </section>

                <!-- Scroll Spacer untuk testing FAB -->
                <div class="h-96 flex items-center justify-center text-gray-500 dark:text-gray-400">
                    <div class="text-center">
                        <i class="fas fa-arrow-down text-2xl mb-2 animate-bounce"></i>
                        <p>Scroll ke bawah untuk melihat Floating Action Button</p>
                    </div>
                </div>
            </div>
        </main>

        <!-- Floating Action Button -->
        <FloatingActionButton :isDark="isDark" @toggleDarkMode="toggleDarkMode" />

        <!-- Footer -->
        <footer class="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8 transition-colors">
            <div class="container mx-auto px-4 sm:px-6 text-center">
                <div class="flex items-center justify-center mb-4">
                    <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <i class="fas fa-cloud text-white text-sm"></i>
                    </div>
                    <h3 class="text-lg font-bold text-gray-900 dark:text-white">NVXCloud</h3>
                </div>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                    Powerful CDN & URL Shortener dengan domain pendek
                </p>
                <div class="flex justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <span>API: www.nievexsviz.my.id</span>
                    <span>•</span>
                    <span>Public: shinai.my.id</span>
                </div>
            </div>
        </footer>
    </div>
</template>

<script>
import { healthService } from './services/api.js'
import ThemeToggle from './components/ThemeToggle.vue'
import FileUpload from './components/FileUpload.vue'
import UrlShortener from './components/UrlShortener.vue'
import FloatingActionButton from './components/FloatingActionButton.vue'

export default {
    name: 'App',
    components: {
        ThemeToggle,
        FileUpload,
        UrlShortener,
        FloatingActionButton
    },
    data() {
        return {
            isDark: false,
            stats: {
                filesUploaded: 0,
                urlsCreated: 0
            },
            recentFiles: [],
            recentUrls: []
        }
    },
    mounted() {
        this.loadFromStorage()
        this.checkSystemTheme()
    },
    methods: {
        toggleDarkMode() {
            this.isDark = !this.isDark
            this.applyTheme()
            localStorage.setItem('nvxcloud-theme', this.isDark ? 'dark' : 'light')
        },

        checkSystemTheme() {
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                this.isDark = true
            }
            this.applyTheme()
        },

        applyTheme() {
            if (this.isDark) {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
        },

        onFileUploaded(result) {
            this.stats.filesUploaded++
            this.recentFiles.unshift({
                id: result.data.id,
                filename: result.data.filename,
                url: result.data.url
            })
            if (this.recentFiles.length > 5) {
                this.recentFiles = this.recentFiles.slice(0, 5)
            }
            this.saveToStorage()
        },

        onUrlCreated(result) {
            this.stats.urlsCreated++
            this.recentUrls.unshift({
                id: result.data.id,
                short_url: result.data.short_url
            })
            if (this.recentUrls.length > 5) {
                this.recentUrls = this.recentUrls.slice(0, 5)
            }
            this.saveToStorage()
        },

        saveToStorage() {
            const data = {
                stats: this.stats,
                recentFiles: this.recentFiles,
                recentUrls: this.recentUrls
            }
            localStorage.setItem('nvxcloud-data', JSON.stringify(data))
        },

        loadFromStorage() {
            const saved = localStorage.getItem('nvxcloud-data')
            if (saved) {
                const data = JSON.parse(saved)
                this.stats = data.stats || this.stats
                this.recentFiles = data.recentFiles || []
                this.recentUrls = data.recentUrls || []
            }

            const theme = localStorage.getItem('nvxcloud-theme')
            if (theme) {
                this.isDark = theme === 'dark'
            }
            this.applyTheme()
        }
    }
}
</script>

<style>
/* Smooth scrolling */
html {
    scroll-behavior: smooth;
}

/* Custom scrollbar */
::-webkit-scrollbar {
    width: 8px;
}

::-webkit-scrollbar-track {
    background: #f1f5f9;
}

.dark ::-webkit-scrollbar-track {
    background: #1e293b;
}

::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
}

.dark ::-webkit-scrollbar-thumb {
    background: #475569;
}

::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}
</style>
