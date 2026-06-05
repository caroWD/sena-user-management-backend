import * as z from 'zod'

export const idRequestSchema = z.object({
  id: z.uuidv7({ error: 'El Id debe tener el formato de UUIDv7.' }),
})

export type IdRequest = z.infer<typeof idRequestSchema>

export type AuthResponse = {
  message: string
  status: boolean
  token: string | null
}

export type BasicResponse = Omit<AuthResponse, 'token'>
