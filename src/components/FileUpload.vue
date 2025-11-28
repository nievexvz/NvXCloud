<template>
    <div class="rounded-2xl shadow-xl p-6 border transition-colors duration-200"
        :class="isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'">
        
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold flex items-center"
                :class="isDark ? 'text-white' : 'text-gray-800'">
                <i class="fas fa-cloud-upload-alt text-blue-500 mr-3"></i>
                CDN File Upload
            </h2>
            <span class="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">Max 25MB</span>
        </div>

        <!-- Drop Zone -->
        <div class="border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer mb-4"
            :class="[
                isDragging 
                    ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                    : isDark 
                        ? 'border-gray-600 hover:border-blue-400 hover:bg-gray-700/50' 
                        : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50',
                isUploading ? 'cursor-not-allowed opacity-50' : ''
            ]"
            @drop="handleDrop"
            @dragover="handleDragOver"
            @dragleave="isDragging = false"
            @click="triggerFileInput">
            
            <input type="file" ref="fileInput" class="hidden" @change="handleFileSelect" :disabled="isUploading">
            
            <div v-if="!selectedFile && !isUploading">
                <i class="fas fa-cloud-upload-alt text-4xl mb-4" :class="isDark ? 'text-gray-500' : 'text-gray-400'"></i>
                <p class="mb-2 text-lg" :class="isDark ? 'text-gray-300' : 'text-gray-600'">Drag & drop file di sini</p>
                <p class="mb-4" :class="isDark ? 'text-gray-400' : 'text-gray-500'">atau klik untuk memilih file</p>
                <button class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200">
                    <i class="fas fa-folder-open mr-2"></i>Pilih File
                </button>
            </div>

            <div v-else-if="selectedFile && !isUploading" class="text-left">
                <div class="border rounded-xl p-4"
                    :class="isDark ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200'">
                    <div class="flex items-center justify-between mb-2">
                        <div class="flex items-center">
                            <i class="fas fa-file text-blue-500 text-xl mr-3"></i>
                            <div>
                                <p class="font-semibold" :class="isDark ? 'text-white' : 'text-gray-800'">{{ selectedFile.name }}</p>
                                <p class="text-sm" :class="isDark ? 'text-gray-400' : 'text-gray-600'">{{ formatFileSize(selectedFile.size) }}</p>
                            </div>
                        </div>
                        <button @click.stop="removeFile" class="text-red-500 hover:text-red-700">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div v-else-if="isUploading" class="py-4">
                <i class="fas fa-spinner fa-spin text-blue-500 text-2xl mb-3"></i>
                <p class="mb-2" :class="isDark ? 'text-gray-300' : 'text-gray-600'">Uploading file...</p>
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full transition-all duration-300" :style="{ width: uploadProgress + '%' }"></div>
                </div>
                <p class="text-sm mt-2" :class="isDark ? 'text-gray-400' : 'text-gray-500'">{{ Math.round(uploadProgress) }}%</p>
            </div>
        </div>

        <!-- Upload Button -->
        <button v-if="selectedFile && !isUploading"
            @click="uploadFile"
            class="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-lg transition duration-200 flex items-center justify-center"
            :disabled="isUploading">
            <i class="fas fa-upload mr-2"></i>
            Upload ke GitHub CDN
        </button>

        <!-- Result -->
        <div v-if="uploadResult" class="mt-6 animate-fade-in">
            <div class="border rounded-2xl p-6"
                :class="isDark ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'">
                <div class="flex items-center mb-4">
                    <i class="fas fa-check-circle text-green-500 text-xl mr-3"></i>
                    <h3 class="text-lg font-bold" :class="isDark ? 'text-white' : 'text-gray-800'">File Berhasil Diupload!</h3>
                </div>
                
                <div class="space-y-3">
                    <div>
                        <label class="text-sm font-medium mb-1 block" :class="isDark ? 'text-gray-400' : 'text-gray-600'">URL File:</label>
                        <div class="flex items-center">
                            <input type="text" :value="uploadResult.data.url" readonly
                                class="flex-1 border rounded-l-lg px-4 py-2 focus:outline-none"
                                :class="isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-700'">
                            <button @click="copyToClipboard(uploadResult.data.url)"
                                class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-r-lg transition duration-200">
                                <i class="fas fa-copy"></i>
                            </button>
                        </div>
                    </div>

                    <!-- QR Code -->
                    <div v-if="uploadResult.data.url" class="mt-4 pt-4 border-t" :class="isDark ? 'border-gray-600' : 'border-gray-200'">
                        <label class="text-sm font-medium mb-3 block" :class="isDark ? 'text-gray-400' : 'text-gray-600'">QR Code:</label>
                        <div class="flex flex-col items-center space-y-3">
                            <img :src="qrCodeUrl" alt="QR Code" class="border rounded-lg" :class="isDark ? 'border-gray-600' : 'border-gray-300'">
                            <button @click="downloadQR(uploadResult.data.url, uploadResult.data.id)"
                                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200 flex items-center">
                                <i class="fas fa-download mr-2"></i>
                                Download QR
                            </button>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="text-sm font-medium" :class="isDark ? 'text-gray-400' : 'text-gray-600'">File ID:</label>
                            <p class="font-semibold" :class="isDark ? 'text-white' : 'text-gray-800'">{{ uploadResult.data.id }}</p>
                        </div>
                        <div>
                            <label class="text-sm font-medium" :class="isDark ? 'text-gray-400' : 'text-gray-600'">Size:</label>
                            <p class="font-semibold" :class="isDark ? 'text-white' : 'text-gray-800'">{{ formatFileSize(uploadResult.data.size) }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Error -->
        <div v-if="error" class="mt-4 border rounded-xl p-4" :class="isDark ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-200'">
            <div class="flex items-center">
                <i class="fas fa-exclamation-triangle text-red-500 mr-3"></i>
                <p class="text-red-700 dark:text-red-400">{{ error }}</p>
            </div>
        </div>
    </div>
</template>

<script>
import { cdnService } from '../services/api.js'
import { useQRGenerator } from '../utils/qrGenerator.js'

export default {
    name: 'FileUpload',
    props: {
        isDark: Boolean
    },
    emits: ['fileUploaded'],
    data() {
        return {
            selectedFile: null,
            isUploading: false,
            isDragging: false,
            uploadProgress: 0,
            uploadResult: null,
            error: null
        }
    },
    computed: {
        qrCodeUrl() {
            if (!this.uploadResult?.data?.url) return ''
            const { generateQR } = useQRGenerator()
            return generateQR(this.uploadResult.data.url, 150, 1, 'png')
        }
    },
    methods: {
        triggerFileInput() {
            if (!this.isUploading) {
                this.$refs.fileInput.click()
            }
        },
        handleFileSelect(event) {
            const file = event.target.files[0]
            if (file) {
                this.validateAndSetFile(file)
            }
        },
        handleDragOver(event) {
            event.preventDefault()
            this.isDragging = true
        },
        handleDrop(event) {
            event.preventDefault()
            this.isDragging = false
            const files = event.dataTransfer.files
            if (files.length > 0) {
                this.validateAndSetFile(files[0])
            }
        },
        validateAndSetFile(file) {
            this.error = null
            this.uploadResult = null
            if (file.size > 25 * 1024 * 1024) {
                this.error = 'Ukuran file melebihi 25MB'
                return
            }
            this.selectedFile = file
        },
        removeFile() {
            this.selectedFile = null
            this.$refs.fileInput.value = ''
            this.error = null
            this.uploadResult = null
        },
        async uploadFile() {
            if (!this.selectedFile) return
            this.isUploading = true
            this.uploadProgress = 0
            this.error = null
            try {
                const progressInterval = setInterval(() => {
                    if (this.uploadProgress < 90) {
                        this.uploadProgress += 10
                    }
                }, 200)
                const result = await cdnService.uploadFile(this.selectedFile)
                clearInterval(progressInterval)
                this.uploadProgress = 100
                this.uploadResult = result
                this.$emit('fileUploaded', result)
                setTimeout(() => {
                    this.selectedFile = null
                    this.isUploading = false
                    this.$refs.fileInput.value = ''
                }, 2000)
            } catch (error) {
                this.error = error.response?.data?.message || 'Upload gagal'
                this.isUploading = false
                this.uploadProgress = 0
            }
        },
        formatFileSize(bytes) {
            if (bytes === 0) return '0 Bytes'
            const k = 1024
            const sizes = ['Bytes', 'KB', 'MB', 'GB']
            const i = Math.floor(Math.log(bytes) / Math.log(k))
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
        },
        copyToClipboard(text) {
            navigator.clipboard.writeText(text)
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