<template>
  <div style="max-width: 400px; margin: 2rem auto; text-align: center;">
    <h2>Выберите вашу роль</h2>
    <div style="display: flex; justify-content: space-around; margin-top: 2rem;">
      <button @click="goToRole('engineer')" style="padding: 1rem 2rem; font-size: 1rem;">Engineer</button>
      <button @click="goToRole('manager')" style="padding: 1rem 2rem; font-size: 1rem;">Manager</button>
      <button @click="goToRole('leader')" style="padding: 1rem 2rem; font-size: 1rem;">Leader</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goToRole(role) {
  if (role === 'engineer') {
    router.push('/engineer')
  } else if (role === 'manager') {
    router.push('/manager')
  } else if (role === 'leader') {
    router.push('/leader')
  }
}
</script>
