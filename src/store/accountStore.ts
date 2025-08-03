import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Account } from '@/types'

export const useAccountStore = defineStore('accountStore', () => {
  const accounts = ref<Account[]>(JSON.parse(localStorage.getItem('accounts') || '[]'))

  function addAccount(account: Account) {
    accounts.value.push(account)
  }

  function removeAccount(id: string) {
    accounts.value = accounts.value.filter((a) => a.id !== id)
  }

  function updateAccount(updated: Account) {
    const index = accounts.value.findIndex((a) => a.id === updated.id)
    if (index !== -1) accounts.value[index] = updated
  }

  watch(
    accounts,
    () => {
      localStorage.setItem('accounts', JSON.stringify(accounts.value))
    },
    { deep: true },
  )

  return { accounts, addAccount, removeAccount, updateAccount }
})
