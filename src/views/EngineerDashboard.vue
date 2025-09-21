<template>
  <div>
    <h2>Engineer Dashboard</h2>
    <section style="margin-bottom: 2rem;">
      <h3>Create New Defect</h3>
      <form @submit.prevent="addNewDefect">
        <input
          v-model="newTitle"
          placeholder="Defect title"
          required
          style="padding: 0.5rem; width: 300px; margin-right: 1rem;"
        />
        <button type="submit" style="padding: 0.5rem 1rem;">Add Defect</button>
      </form>
    </section>

    <section>
      <h3>Your Assigned Defects</h3>
      <table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="defect in assignedDefects" :key="defect.id">
            <td>{{ defect.id }}</td>
            <td>{{ defect.title }}</td>
            <td>{{ defect.status }}</td>
            <td>
              <select v-model="statusMap[defect.id]" @change="updateStatus(defect.id)">
                <option value="open">Open</option>
                <option value="in progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </td>
          </tr>
          <tr v-if="assignedDefects.length === 0">
            <td colspan="4" style="text-align:center;">No defects assigned to you.</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const newTitle = ref('')

const assignedDefects = computed(() =>
  store.state.defects.filter(d => d.assignedTo === 'engineer')
)

const statusMap = ref({})

watch(
  assignedDefects,
  (newVal) => {
    const map = {}
    newVal.forEach(d => {
      map[d.id] = d.status
    })
    statusMap.value = map
  },
  { immediate: true }
)

function addNewDefect() {
  if (newTitle.value.trim() === '') return
  store.dispatch('addDefect', newTitle.value.trim())
  newTitle.value = ''
}

function updateStatus(id) {
  const status = statusMap.value[id]
  store.dispatch('updateDefectStatus', { id, status })
}
</script>
