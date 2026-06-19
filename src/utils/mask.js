export const maskPhone = (phone) => {
  if (!phone || phone.length < 11) return phone
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

export const maskEmail = (email) => {
  if (!email || !email.includes('@')) return email
  const [name, domain] = email.split('@')
  if (name.length <= 2) return email
  return `${name.slice(0, 2)}****@${domain}`
}

export const maskIdCard = (idCard) => {
  if (!idCard || idCard.length !== 18) return idCard
  return `${idCard.slice(0, 6)}**********${idCard.slice(-4)}`
}

export const maskBankCard = (cardNumber) => {
  if (!cardNumber || cardNumber.length < 16) return cardNumber
  const length = cardNumber.length
  return `${cardNumber.slice(0, 4)} ${'*'.repeat(length - 8)} ${cardNumber.slice(-4)}`
}

export const maskName = (name) => {
  if (!name || name.length <= 1) return name
  return name.charAt(0) + '*'.repeat(name.length - 1)
}