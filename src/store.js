import { createStore } from 'vuex'

const store = createStore({
  state() {
    return {
      defects: [
        // Sample defects
        { id: 1, title: 'Login button not responsive', status: 'open', assignedTo: 'engineer' },
        { id: 2, title: 'Page crashes on submit', status: 'in progress', assignedTo: 'engineer' },
        { id: 3, title: 'Typo in dashboard header', status: 'resolved', assignedTo: 'engineer' }
      ],
      nextId: 4
    }
  },
  mutations: {
    addDefect(state, payload) {
      const newDefect = {
        id: state.nextId,
        title: payload.title,
        status: 'open',
        assignedTo: 'engineer'
      }
      state.defects.push(newDefect)
      state.nextId++
    },
    updateDefectStatus(state, payload) {
      const defect = state.defects.find(d => d.id === payload.id)
      if (defect) {
        defect.status = payload.status
      }
    },
    assignDefect(state, payload) {
      const defect = state.defects.find(d => d.id === payload.id)
      if (defect) {
        defect.assignedTo = payload.assignedTo
      }
    }
  },
  actions: {
    addDefect({ commit }, title) {
      commit('addDefect', { title })
    },
    updateDefectStatus({ commit }, { id, status }) {
      commit('updateDefectStatus', { id, status })
    },
    assignDefect({ commit }, { id, assignedTo }) {
      commit('assignDefect', { id, assignedTo })
    }
  },
  getters: {
    defectsByStatus: (state) => (status) => {
      return state.defects.filter(d => d.status === status)
    },
    defectsCountByStatus: (state) => {
      const counts = { open: 0, 'in progress': 0, resolved: 0 }
      state.defects.forEach(d => {
        if (counts[d.status] !== undefined) {
          counts[d.status]++
        }
      })
      return counts
    },
    totalDefects: (state) => {
      return state.defects.length
    }
  }
})

export default store
