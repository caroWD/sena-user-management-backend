export type Gender = 'male' | 'female' | 'non-binary'

export class UserGender {
  value: Gender

  private constructor(value: Gender) {
    this.value = value
  }

  public static create(value: Gender): UserGender {
    if (value === null) throw new Error('El Genero no puede ser nulo.')

    if (typeof value !== 'string')
      throw new Error('El Genero debe ser una cadena de caracteres.')

    if (!value.trim().length)
      throw new Error('El Genero no puede ser una cadena de caracteres vacía.')

    if (!['male', 'female', 'non-binary'].includes(value.trim()))
      throw new Error(
        'El Genero debe ser: <<male>> | <<female>> | <<non-binary>>.'
      )

    return new UserGender(value)
  }
}
