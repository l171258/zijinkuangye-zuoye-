import DOMPurify from 'dompurify'

export const sanitizeHTML = (html) => {
  if (!html) return ''
  return DOMPurify.sanitize(html)
}

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export const sanitizeURL = (url) => {
  if (!url) return ''
  
  try {
    const parsed = new URL(url)
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return ''
    }
    return url
  } catch {
    return ''
  }
}

export const sanitizeFileName = (fileName) => {
  if (!fileName) return ''
  
  return fileName.replace(/[\\/:*?"<>|]/g, '_')
}

export const stripHTML = (html) => {
  if (!html) return ''
  
  const temp = document.createElement('div')
  temp.innerHTML = html
  return temp.textContent || temp.innerText || ''
}