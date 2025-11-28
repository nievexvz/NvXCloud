// Konfigurasi Quick Links untuk Speed Dial
export const quickLinksConfig = {
    // Links utama
    primaryLinks: [
        {
            name: 'API Documentation',
            icon: 'fas fa-book',
            url: 'https://www.nievexsviz.my.id/docs.html',
            color: 'bg-blue-500 hover:bg-blue-600',
            badge: 'Docs'
        },
        {
            name: 'GitHub Repository', 
            icon: 'fab fa-github',
            url: 'https://github.com/nievexvz',
            color: 'bg-gray-700 hover:bg-gray-800',
            badge: 'Code'
        },
        {
            name: 'Vue.js Demo',
            icon: 'fab fa-vuejs',
            url: 'https://nvxcloud-vue.vercel.app',
            color: 'bg-green-500 hover:bg-green-600',
            badge: 'Demo'
        }
    ],
    
    // Links CDN & Shortener
    serviceLinks: [
        {
            name: 'CDN Files',
            icon: 'fas fa-cloud',
            url: 'https://shinai.my.id',
            color: 'bg-purple-500 hover:bg-purple-600',
            badge: 'Files'
        },
        {
            name: 'Short URLs',
            icon: 'fas fa-link',
            url: 'https://shinai.my.id',
            color: 'bg-indigo-500 hover:bg-indigo-600', 
            badge: 'Links'
        },
        {
            name: 'API Health',
            icon: 'fas fa-heart-pulse',
            url: 'https://www.nievexsviz.my.id/health',
            color: 'bg-red-500 hover:bg-red-600',
            badge: 'Status'
        }
    ],
    
    // Quick actions
    quickActions: [
        {
            name: 'Copy URL',
            icon: 'fas fa-copy',
            action: 'copyUrl',
            color: 'bg-yellow-500 hover:bg-yellow-600',
            description: 'Salin URL halaman ini'
        },
        {
            name: 'Dark Mode',
            icon: 'fas fa-moon',
            action: 'toggleDark',
            color: 'bg-gray-600 hover:bg-gray-700',
            description: 'Toggle dark/light mode'
        },
        {
            name: 'Refresh',
            icon: 'fas fa-sync-alt',
            action: 'refresh',
            color: 'bg-blue-500 hover:bg-blue-600',
            description: 'Muat ulang halaman'
        }
    ]
}
