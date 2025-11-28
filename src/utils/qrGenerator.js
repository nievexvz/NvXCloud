export const useQRGenerator = () => {
  const QR_BASE = 'https://qrsapi.vercel.app'
  
  const generateQR = (text, size = 200, margin = 1, format = 'png') => {
    const validSize = Math.min(Math.max(size, 50), 1000)
    const validMargin = Math.min(Math.max(margin, 1), 10)
    const validFormat = ['png', 'jpg', 'svg', 'eps', 'pdf'].includes(format.toLowerCase()) ? format : 'png'
    
    const encodedText = encodeURIComponent(text)
    return `${QR_BASE}/api/qr/generate?text=${encodedText}&size=${validSize}&margin=${validMargin}&format=${validFormat}`
  }
  
  const downloadQR = async (text, filename = 'qr-code') => {
    const qrUrl = generateQR(text, 300, 2, 'png')
    
    try {
      const response = await fetch(qrUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${filename}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Failed to download QR code:', error)
    }
  }
  
  return {
    generateQR,
    downloadQR
  }
}