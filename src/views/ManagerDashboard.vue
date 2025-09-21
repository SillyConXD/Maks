<template>
  <div>
    <h2>Manager Dashboard</h2>

    <section style="margin-bottom: 2rem;">
      <h3>All Defects</h3>
      <table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Change Status</th>
            <th>Assign To Engineer</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="defect in defects" :key="defect.id">
            <td>{{ defect.id }}</td>
            <td>{{ defect.title }}</td>
            <td>{{ defect.status }}</td>
            <td>{{ defect.assignedTo }}</td>
            <td>
              <select v-model="statusMap[defect.id]" @change="updateStatus(defect.id)">
                <option value="open">Open</option>
                <option value="in progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </td>
            <td>
              <select v-model="assignMap[defect.id]" @change="assignDefect(defect.id)">
                <option value="engineer">Engineer</option>
                <option value="manager">Manager</option>
                <option value="leader">Leader</option>
              </select>
            </td>
          </tr>
          <tr v-if="defects.length === 0">
            <td colspan="6" style="text-align:center;">No defects found.</td>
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

const defects = computed(() => store.state.defects)

const statusMap = ref({})
const assignMap = ref({})

watch(
  defects,
  (newVal) => {
    const statusMapInit = {}
    const assignMapInit = {}
    newVal.forEach(d => {
      statusMapInit[d.id] = d.status
      assignMapInit[d.id] = d.assignedTo
    })
    statusMap.value = statusMapInit
    assignMap.value = assignMapInit
  },
  { immediate: true }
)

function updateStatus(id) {
  const status = statusMap.value[id]
  store.dispatch('updateDefectStatus', { id, status })
}

function assignDefect(id) {
  const assignedTo = assignMap.value[id]
  store.dispatch('assignDefect', { id, assignedTo })
}
</script>
