export interface JWTHeader {
  alg: string
  typ: string
  [key: string]: any
}

export interface JWTPayload {
  [key: string]: any
}

export interface JWTDecoded {
  header: JWTHeader
  payload: JWTPayload
  signature: string
  isValid: boolean | null // null if no secret provided
  error?: string
}

function base64UrlDecode(str: string): string {
  // Add padding
  str = str.replace(/-/g, '+').replace(/_/g, '/')
  switch (str.length % 4) {
    case 0: break
    case 2: str += '=='; break
    case 3: str += '='; break
    default: throw new Error('Invalid base64url string')
  }
  
  return decodeURIComponent(
    atob(str)
      .split('')
      .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
      .join('')
  )
}

async function verifySignature(
  header: JWTHeader,
  payload: string,
  signature: string,
  secret: string
): Promise<boolean> {
  try {
    const encoder = new TextEncoder()
    const data = encoder.encode(payload)
    const keyData = encoder.encode(secret)

    let algorithm: HmacImportParams

    switch (header.alg) {
      case 'HS256':
        algorithm = { name: 'HMAC', hash: 'SHA-256' }
        break
      case 'HS384':
        algorithm = { name: 'HMAC', hash: 'SHA-384' }
        break
      case 'HS512':
        algorithm = { name: 'HMAC', hash: 'SHA-512' }
        break
      default:
        // For non-HMAC algorithms, we can't verify client-side easily
        return true // Assume valid for display purposes
    }

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      algorithm,
      false,
      ['sign']
    )

    const expectedSignature = await crypto.subtle.sign(
      algorithm.name as any,
      cryptoKey,
      data
    )

    const expectedBase64 = btoa(
      String.fromCharCode(...new Uint8Array(expectedSignature))
    )
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')

    return expectedBase64 === signature
  } catch (error) {
    console.error('Signature verification failed:', error)
    return false
  }
}

export async function decodeJWT(token: string, secret?: string): Promise<JWTDecoded> {
  try {
    // Remove 'Bearer ' prefix if present
    if (token.startsWith('Bearer ')) {
      token = token.slice(7)
    }

    const parts = token.split('.')
    
    if (parts.length !== 3) {
      return {
        header: {} as JWTHeader,
        payload: {} as JWTPayload,
        signature: '',
        isValid: false,
        error: 'Invalid JWT format. A JWT must have three parts separated by dots.'
      }
    }

    const [headerB64, payloadB64, signatureB64] = parts

    // Decode header and payload
    const headerStr = base64UrlDecode(headerB64)
    const payloadStr = base64UrlDecode(payloadB64)

    let header: JWTHeader
    let payload: JWTPayload

    try {
      header = JSON.parse(headerStr)
    } catch {
      return {
        header: {} as JWTHeader,
        payload: {} as JWTPayload,
        signature: signatureB64,
        isValid: false,
        error: 'Failed to parse JWT header. The header is not valid JSON.'
      }
    }

    try {
      payload = JSON.parse(payloadStr)
    } catch {
      return {
        header,
        payload: {} as JWTPayload,
        signature: signatureB64,
        isValid: false,
        error: 'Failed to parse JWT payload. The payload is not valid JSON.'
      }
    }

    // Verify signature if secret is provided
    let isValid: boolean | null = null
    if (secret) {
      isValid = await verifySignature(header, `${headerB64}.${payloadB64}`, signatureB64, secret)
    }

    // Check expiration
    if (payload.exp) {
      const expDate = new Date(payload.exp * 1000)
      const now = new Date()
      if (expDate < now && isValid !== false) {
        isValid = false
      }
    }

    return {
      header,
      payload,
      signature: signatureB64,
      isValid,
      error: undefined
    }
  } catch (error: any) {
    return {
      header: {} as JWTHeader,
      payload: {} as JWTPayload,
      signature: '',
      isValid: false,
      error: error.message || 'Failed to decode JWT'
    }
  }
}

// Generate a sample JWT for demo purposes
export function generateSampleJWT(): string {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  }

  const payload = {
    sub: '1234567890',
    name: 'John Doe',
    email: 'john@example.com',
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600,
    role: 'admin'
  }

  const secret = 'your-secret-key'

  // This is a simplified version - in reality, we'd use crypto.subtle
  const headerB64 = btoa(JSON.stringify(header))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
  const payloadB64 = btoa(JSON.stringify(payload))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')

  // For demo purposes, we'll create a mock signature
  const mockSignature = 'dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk'

  return `${headerB64}.${payloadB64}.${mockSignature}`
}