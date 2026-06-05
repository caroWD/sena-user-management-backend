export type Role = 'admin' | 'suport' | 'regular'

export class UserRole {
  value: Role

  private constructor(value: Role) {
    this.value = value
  }

  public static create(value: Role): UserRole {
    if (value === null) throw new Error('El Rol no puede ser nulo.')

    if (typeof value !== 'string')
      throw new Error('El Rol debe ser una cadena de caracteres.')

    if (!value.trim().length)
      throw new Error('El Rol no puede ser una cadena de caracteres vacía.')

    if (!['admin', 'suport', 'regular'].includes(value.trim()))
      throw new Error('El Rol debe ser: <<admin>> | <<suport>> | <<regular>>.')

    return new UserRole(value)
  }
}
