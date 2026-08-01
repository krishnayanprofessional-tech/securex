export interface PasswordOptions {
  length: number
  includeUppercase: boolean
  includeLowercase: boolean
  includeNumbers: boolean
  includeSymbols: boolean
  excludeAmbiguous: boolean
}

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz"
const NUMBERS = "0123456789"
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?"
const AMBIGUOUS = "Il1O0"

function getCharSet(options: PasswordOptions): string {
  let charset = ""
  if (options.includeUppercase) charset += UPPERCASE
  if (options.includeLowercase) charset += LOWERCASE
  if (options.includeNumbers) charset += NUMBERS
  if (options.includeSymbols) charset += SYMBOLS
  
  if (options.excludeAmbiguous && charset) {
    charset = charset
      .split("")
      .filter(char => !AMBIGUOUS.includes(char))
      .join("")
  }
  
  return charset
}

function getRandomChar(charset: string): string {
  const array = new Uint32Array(1)
  crypto.getRandomValues(array)
  return charset[array[0] % charset.length]
}

export function generatePassword(options: PasswordOptions): string {
  const charset = getCharSet(options)
  
  if (!charset) return ""
  
  let password = ""
  
  // Ensure at least one character from each selected category
  const requiredChars: string[] = []
  
  if (options.includeUppercase) {
    const upper = options.excludeAmbiguous 
      ? UPPERCASE.split("").filter(c => !AMBIGUOUS.includes(c)).join("")
      : UPPERCASE
    requiredChars.push(getRandomChar(upper))
  }
  if (options.includeLowercase) {
    const lower = options.excludeAmbiguous
      ? LOWERCASE.split("").filter(c => !AMBIGUOUS.includes(c)).join("")
      : LOWERCASE
    requiredChars.push(getRandomChar(lower))
  }
  if (options.includeNumbers) {
    const nums = options.excludeAmbiguous
      ? NUMBERS.split("").filter(c => !AMBIGUOUS.includes(c)).join("")
      : NUMBERS
    requiredChars.push(getRandomChar(nums))
  }
  if (options.includeSymbols) {
    requiredChars.push(getRandomChar(SYMBOLS))
  }
  
  // Fill the rest with random characters
  const remainingLength = options.length - requiredChars.length
  for (let i = 0; i < remainingLength; i++) {
    password += getRandomChar(charset)
  }
  
  // Insert required characters at random positions
  for (const char of requiredChars) {
    const array = new Uint32Array(1)
    crypto.getRandomValues(array)
    const pos = array[0] % (password.length + 1)
    password = password.slice(0, pos) + char + password.slice(pos)
  }
  
  return password
}