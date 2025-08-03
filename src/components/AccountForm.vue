<template>
  <div class="wrapper">
    <div class="header">
      <h2>Учетные записи</h2>
      <el-button type="primary" icon="Plus" @click="addNewAccount" circle />
    </div>

    <el-alert
      title="Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;"
      type="info"
      :closable="false"
      class="hint"
      show-icon
    />

    <transition-group name="fade" tag="div" class="accounts-list">
      <div v-for="acc in accountStore.accounts" :key="acc.id" class="account-card">
        <el-row :gutter="12" class="fields-row">
          <el-col :span="6">
            <el-input
              v-model="acc.rawLabel"
              placeholder="Метки"
              @blur="handleChange(acc)"
              :maxlength="50"
              :class="{ error: !acc.isValid && acc.rawLabel.length > 50 }"
            />
          </el-col>

          <el-col :span="4">
            <el-select
              v-model="acc.type"
              placeholder="Тип"
              @change="handleChange(acc)"
              class="full-width"
            >
              <el-option label="LDAP" value="LDAP" />
              <el-option label="Локальная" value="Локальная" />
            </el-select>
          </el-col>

          <el-col :span="5">
            <el-input
              v-model="acc.login"
              placeholder="Логин"
              @blur="handleChange(acc)"
              :maxlength="100"
              :class="{ error: !acc.isValid && !acc.login }"
            />
          </el-col>

          <el-col :span="5" v-if="acc.type === 'Локальная'">
            <el-input
              v-model="acc.password"
              :type="passwordVisible[acc.id] ? 'text' : 'password'"
              placeholder="Пароль"
              @blur="handleChange(acc)"
              :maxlength="100"
              :class="{ error: !acc.isValid && !acc.password }"
            >
              <template #suffix>
                <el-icon
                  class="el-input__icon"
                  @click="togglePasswordVisibility(acc.id)"
                  style="cursor: pointer"
                >
                  <View v-if="passwordVisible[acc.id]" />
                  <Hide v-else />
                </el-icon>
              </template>
            </el-input>
          </el-col>

          <el-col :span="2" class="action-col">
            <el-button icon="Delete" type="danger" circle @click="removeAccount(acc.id)" />
          </el-col>
        </el-row>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { useAccountStore } from '@/store/accountStore'
import { validateAccount } from '@/utils/validation'
import { v4 as uuid } from 'uuid'
import type { Account } from '@/types'
import { View, Hide } from '@element-plus/icons-vue'
import { ref } from 'vue'

const accountStore = useAccountStore()
const passwordVisible = ref<Record<string, boolean>>({})

function parseLabels(raw: string) {
  return raw
    .split(';')
    .map((label) => label.trim())
    .filter((label) => label)
    .map((label) => ({ text: label }))
}

function togglePasswordVisibility(id: string) {
  passwordVisible.value[id] = !passwordVisible.value[id]
}

function handleChange(account: Account) {
  account.labels = parseLabels(account.rawLabel)
  account.isValid = validateAccount(account)
  if (account.type === 'LDAP') account.password = null
  accountStore.updateAccount(account)
}

function addNewAccount() {
  const newAcc: Account = {
    id: uuid(),
    rawLabel: '',
    labels: [],
    type: 'LDAP',
    login: '',
    password: null,
    isValid: false,
  }
  accountStore.addAccount(newAcc)
}

function removeAccount(id: string) {
  accountStore.removeAccount(id)
  delete passwordVisible.value[id]
}
</script>

<style scoped>
.wrapper {
  max-width: 960px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.hint {
  margin-bottom: 24px;
}

.accounts-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.account-card {
  padding: 16px;
  border: 1px solid #dcdfe6;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  background-color: #fff;
  transition: all 0.3s ease;
}

.fields-row {
  align-items: center;
}

.full-width {
  width: 100%;
}

.error .el-input__wrapper {
  border-color: #f56c6c !important;
}

.action-col {
  display: flex;
  justify-content: center;
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
