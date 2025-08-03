export function validateAccount(account: any): boolean {
  const loginValid = !!account.login && account.login.length <= 100
  const passwordValid =
    account.type === 'LDAP' || (!!account.password && account.password.length <= 100)
  return loginValid && passwordValid
}
