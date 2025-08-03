export type AccountType = 'LDAP' | 'Локальная'

export interface Label {
  text: string
}

export interface Account {
  id: string
  rawLabel: string
  labels: Label[]
  type: AccountType
  login: string
  password: string | null
  isValid: boolean
}
