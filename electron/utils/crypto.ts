// electron/utils/crypto.ts
import crypto from 'crypto'

const APP_SECRET_KEY = crypto.scryptSync('isomer-think-secret-v1', 'salt', 32)
const ALGORITHM = 'aes-256-gcm'
const MAGIC_HEADER = Buffer.from('ISTPLv1')

export const cryptoUtils = {
  encryptData: (data: any): Buffer => {
    const jsonStr = JSON.stringify(data)
    const iv = crypto.randomBytes(16)
    
    const cipher = crypto.createCipheriv(ALGORITHM, APP_SECRET_KEY, iv)
    let encrypted = cipher.update(jsonStr, 'utf8')
    encrypted = Buffer.concat([encrypted, cipher.final()])
    
    const authTag = cipher.getAuthTag()

    return Buffer.concat([
      MAGIC_HEADER,
      iv,
      authTag,
      encrypted
    ])
  },

  decryptData: (fileBuffer: Buffer): any => {
    const header = fileBuffer.subarray(0, MAGIC_HEADER.length)
    if (!header.equals(MAGIC_HEADER)) {
      throw new Error("Format file tidak valid.")
    }

    const iv = fileBuffer.subarray(MAGIC_HEADER.length, MAGIC_HEADER.length + 16)
    const authTag = fileBuffer.subarray(MAGIC_HEADER.length + 16, MAGIC_HEADER.length + 32)
    const encryptedText = fileBuffer.subarray(MAGIC_HEADER.length + 32)

    const decipher = crypto.createDecipheriv(ALGORITHM, APP_SECRET_KEY, iv)
    decipher.setAuthTag(authTag)
    
    let decrypted = decipher.update(encryptedText)
    decrypted = Buffer.concat([decrypted, decipher.final()])

    return JSON.parse(decrypted.toString('utf8'))
  }
}