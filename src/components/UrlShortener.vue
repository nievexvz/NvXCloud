<template>
    <div class="rounded-2xl shadow-xl p-6 border transition-colors duration-200"
        :class="isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'">
        
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold flex items-center"
                :class="isDark ? 'text-white' : 'text-gray-800'">
                <i class="fas fa-link text-green-500 mr-3"></i>
                URL Shortener
            </h2>
            <span class="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">GitHub Gist</span>
        </div>

        <div class="space-y-4">
            <!-- URL Input -->
            <div>
                <label class="block text-sm font-bold mb-2" :class="isDark ? 'text-gray-300' : 'text-gray-700'">
                    <i class="fas fa-globe mr-2"></i>URL Tujuan
                </label>
                <input 
                    type="url" 
                    v-model="longUrl"
                    placeholder="https://example.com/very-long-url"
                    class="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition duration-200"
                    :class="isDark 
                        ? 'bg-gray-700 border-gray-600 focus:border-green-500 focus:ring-green-900 text-white' 
                        : 'border-gray-200 focus:border-green-500 focus:ring-green-200 text-gray-700'"
                    :disabled="isCreating"
                >
            </div>

            <!-- Custom ID Input -->
            <div>
                <label class="block text-sm font-bold mb-2" :class="isDark ? 'text-gray-300' : 'text-gray-700'">
                    <i class="fas fa-tag mr-2"></i>Custom ID (Opsional)
                </label>
                <input 
                    type="text" 
                    v-model="customId"
                    placeholder="my-custom-link"
                    class="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition duration-200"
                    :class="isDark 
                        ? 'bg-gray-700 border-gray-600 focus:border-green-500 focus:ring-green-900 text-white' 
                        : 'border-gray-200 focus:border-green-500 focus:ring-green-200 text-gray-700'"
                    :disabled="isCreating"
                >
                <p class="text-xs mt-2" :class="isDark ? 'text-gray-400' : 'text-gray-500'">
                    Jika dikosongkan, akan generate ID otomatis
                </p>
            </div>

            <!-- Create Button -->
            <button 
                @click="createShortUrl"
                :disabled="!longUrl || isCreating"
                class="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-4 rounded-lg transition duration-200 flex items-center justify-center"
            >
                <i v-if="isCreating" class="fas fa-spinner fa-spin mr-2"></i>
                <i v-else class="fas fa-compress-alt mr-2"></i>
                {{ isCreating ? 'Memproses...' : 'Buat Short URL' }}
            </button>
        </div>

        <!-- Result -->
        <div v-if="shortenResult" class="mt-6 animate-fade-in">
            <div class="border rounded-2xl p-6"
                :class="isDark ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'">
                <div class="flex items-center mb-4">
                    <i class="fas fa-check-circle text-green-500 text-xl mr-3"></i>
                    <h3 class="text-lg font-bold" :class="isDark ? 'text-white' : 'text-gray-800'">Short URL Berhasil Dibuat!</h3>
                </div>
                
                <div class="space-y-3">
                    <div>
                        <label class="text-sm font-medium mb-1 block" :class="isDark ? 'text-gray-400' : 'text-gray-600'">Short URL:</label>
                        <div class="flex items-center">
                            <input 
                                type="text" 
                                :value="shortenResult.data.short_url" 
                                readonly
                                class="flex-1 border rounded-l-lg px-4 py-2 focus:outline-none"
                                :class="isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-700'"
                            >
                            <button 
                                @click="copyToClipboard(shortenResult.data.short_url)"
                                class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-r-lg transition duration-200"
                            >
                                <i class="fas fa-copy"></i>
                            </button>
                        </div>
                    </div>

                    <!-- QR Code Section -->
                    <div class="mt-4 pt-4 border-t" :class="isDark ? 'border-gray-600' : 'border-gray-200'">
                        <label class="text-sm font-medium mb-3 block" :class="isDark ? 'text-gray-400' : 'text-gray-600'">QR Code:</label>
                        <div class="flex flex-col items-center space-y-3">
                            <img 
                                :src="qrCodeUrl" 
                                alt="QR Code" 
                                class="border rounded-lg"
                                :class="isDark ? 'border-gray-600' : 'border-gray-300'"
                            />
                            <button 
                                @click="downloadQR(shortenResult.data.short_url, shortenResult.data.id)"
                                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200 flex items-center"
                            >
                                <i class="fas fa-download mr-2"></i>
                                Download QR
                            </button>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="text-sm font-medium" :class="isDark ? 'text-gray-400' : 'text-gray-600'">ID:</label>
                            <p class="font-semibold" :class="isDark ? 'text-white' : 'text-gray-800'">{{ shortenResult.data.id }}</p>
                        </div>
                        <div>
                            <label class="text-sm font-medium" :class="isDark ? 'text-gray-400' : 'text-gray-600'">URL Asli:</label>
                            <p class="font-semibold truncate" :class="isDark ? 'text-white' : 'text-gray-800'">{{ shortenResult.data.original_url }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="mt-4 border rounded-xl p-4" :class="isDark ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-200'">
            <div class="flex items-center">
                <i class="fas fa-exclamation-triangle text-red-500 mr-3"></i>
                <p class="text-red-700 dark:text-red-400">{{ error }}</p>
            </div>
        </div>

        <!-- Recent URLs -->
        <div v-if="recentUrls.length > 0" class="mt-6">
            <h4 class="text-lg font-semibold mb-3" :class="isDark ? 'text-white' : 'text-gray-800'">Recent URLs</h4>
            <div class="space-y-2">
                <div 
                    v-for="url in recentUrls" 
                    :key="url.id"
                    class="flex items-center justify-between p-3 rounded-lg border"
                    :class="isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'"
                >
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center">
                            <i class="fas fa-link text-green-500 mr-2"></i>
                            <span class="text-sm font-medium" :class="isDark ? 'text-white' : 'text-gray-700'">{{ url.id }}</span>
                        </div>
                        <a :href="url.short_url" target="_blank" class="text-xs text-green-500 hover:text-green-600 truncate block">
                            {{ url.short_url }}
                        </a>
                    </div>
                    <button 
                        @click="copyToClipboard(url.short_url)"
                        class="ml-2"
                        :class="isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'"
                    >
                        <i class="fas fa-copy"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { shortenerService } from '../services/api.js'
import { useQRGenerator } from '../utils/qrGenerator.js'

export default {
    name: 'UrlShortener',
    props: {
        isDark: Boolean
    },
    emits: ['urlCreated'],
    data() {
        return {
            longUrl: '',
            customId: '',
            isCreating: false,
            shortenResult: null,
            error: null,
            recentUrls: []
        }
    },
    computed: {
        qrCodeUrl() {
            if (!this.shortenResult?.data?.short_url) return ''
            const { generateQR } = useQRGenerator()
            return generateQR(this.shortenResult.data.short_url, 150, 1, 'png')
        }
    },
    methods: {
        async createShortUrl() {
            if (!this.longUrl) return

            // Validate URL
            try {
                new URL(this.longUrl)
            } catch (error) {
                this.error = 'URL tidak valid. Pastikan URL dimulai dengan http:// atau https://'
                return
            }

            this.isCreating = true
            this.error = null

            try {
                const result = await shortenerService.createShortUrl(this.longUrl, this.customId || null)
                this.shortenResult = result
                
                // Add to recent URLs
                this.recentUrls.unshift({
                    id: result.data.id,
                    short_url: result.data.short_url,
                    original_url: result.data.original_url
                })
                
                // Keep only last 5
                if (this.recentUrls.length > 5) {
                    this.recentUrls = this.recentUrls.slice(0, 5)
                }

                this.$emit('urlCreated', result)
                
                // Reset form
                this.longUrl = ''
                this.customId = ''

            } catch (error) {
                this.error = error.response?.data?.message || 'Gagal membuat short URL'
            } finally {
                this.isCreating = false
            }
        },

        copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('URL copied to clipboard')
            })
        },

        downloadQR(text, filename) {
            const { downloadQR } = useQRGenerator()
            downloadQR(text, filename)
        }
    }
}
</script>

<style scoped>
.animate-fade-in {
    animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>
