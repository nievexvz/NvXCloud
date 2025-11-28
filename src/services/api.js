import axios from 'axios'

// API Backend domain
const API_BASE = 'https://www.nievexsviz.my.id'
// Public domain untuk akses file & short URL
const PUBLIC_DOMAIN = 'https://shinai.my.id'
const API_KEY = 'nvxc'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'x-api-key': API_KEY
  }
})

export const cdnService = {
  async uploadFile(file) {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post('/api/v1/cdn', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      timeout: 30000
    })
    
    // Format response URL untuk menggunakan domain public yang lebih pendek
    if (response.data.success && response.data.data) {
      const originalData = response.data.data
      const filename = originalData.filename
      
      // Ganti URL dengan domain public yang pendek
      response.data.data.url = `${PUBLIC_DOMAIN}/${filename}`
      response.data.data.access_url = `${PUBLIC_DOMAIN}/${filename}`
      
      // Keep original data for reference
      response.data.data.original_url = originalData.url
      response.data.data.api_domain = API_BASE
      response.data.data.public_domain = PUBLIC_DOMAIN
    }
    
    return response.data
  }
}

export const shortenerService = {
  async createShortUrl(url, customId = null) {
    const data = { url }
    if (customId) data.customId = customId
    
    const response = await api.post('/api/v1/short', data, {
      timeout: 10000
    })
    
    // Format short URL untuk menggunakan domain public yang lebih pendek
    if (response.data.success && response.data.data) {
      const originalData = response.data.data
      const shortId = originalData.id
      
      // Ganti short_url dengan domain public yang pendek
      response.data.data.short_url = `${PUBLIC_DOMAIN}/r/${shortId}`
      
      // Keep original data for reference
      response.data.data.original_short_url = originalData.short_url
      response.data.data.api_domain = API_BASE
      response.data.data.public_domain = PUBLIC_DOMAIN
    }
    
    return response.data
  }
}

export const healthService = {
  async checkHealth() {
    const response = await api.get('/health')
    return response.data
  },

  // Check status semua domain untuk monitoring
  async checkAllDomains() {
    const domains = [
      { domain: PUBLIC_DOMAIN, type: 'public', name: 'shinai.my.id' },
      { domain: 'https://www.shinai.my.id', type: 'public', name: 'www.shinai.my.id' },
      { domain: API_BASE, type: 'api', name: 'www.nievexsviz.my.id' },
      { domain: 'https://nievexsviz.my.id', type: 'api', name: 'nievexsviz.my.id' }
    ]
    
    const results = []
    for (const domainInfo of domains) {
      try {
        const response = await axios.get(`${domainInfo.domain}/health`, { timeout: 3000 })
        results.push({
          ...domainInfo,
          status: 'online',
          data: response.data
        })
      } catch (error) {
        results.push({
          ...domainInfo,
          status: 'offline',
          error: error.message
        })
      }
    }
    return results
  }
}

// Export constants untuk digunakan di komponen lain
export const PUBLIC_DOMAIN_URL = PUBLIC_DOMAIN
export const API_BASE_URL = API_BASE
