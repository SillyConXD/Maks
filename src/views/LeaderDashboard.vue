<template>
  <div>
    <h2>Leader Dashboard</h2>
    <section>
      <h3>Defect Summary</h3>
      <ul style="list-style: none; padding: 0; max-width: 400px;">
        <li><strong>Total Defects:</strong> {{ totalDefects }}</li>
        <li><strong>Open:</strong> {{ counts.open }}</li>
        <li><strong>In Progress:</strong> {{ counts['in progress'] }}</li>
        <li><strong>Resolved:</strong> {{ counts.resolved }}</li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const totalDefects = computed(() => store.getters.totalDefects)
const counts = computed(() => store.getters.defectsCountByStatus)
</script>
