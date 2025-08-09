<template>
  <div>
    <base-dialog :show="!!error" @close="closeModal" title="An error occured">
      <p>{{ error }}</p>
    </base-dialog>
    <section>
      <coach-filter @change-filter="handleFilter"></coach-filter>
    </section>
    <section>
      <base-card>
        <div class="controls">
          <base-button mode="outline" @click="loadCoaches(true)"
            >Refresh</base-button
          >
          <base-button link to="/auth?redirect=register" v-if="!isAuthenticated"
            >Login to Register as Coach</base-button
          >
          <base-button link to="/register" v-if="isAuthenticated && !isCoach"
            >Register as Coach</base-button
          >
        </div>
        <div v-if="isLoading">
          <base-spinner></base-spinner>
        </div>
        <ul v-else-if="hasCoaches">
          <coach-item
            v-for="coach in filteredCoaches"
            :key="coach.id"
            :coach="coach"
          ></coach-item>
        </ul>
        <h3 v-else>No coaches found.</h3></base-card
      >
    </section>
  </div>
</template>

<script>
import { defineAsyncComponent } from "vue";

const CoachItem = defineAsyncComponent(() =>
  import("@/components/coaches/CoachItem.vue")
);
const CoachFilter = defineAsyncComponent(() =>
  import("@/components/coaches/CoachFilter.vue")
);

export default {
  computed: {
    filteredCoaches() {
      let coaches = this.$store.getters["coaches/coaches"];
      coaches = coaches.filter((c) => {
        let areas = c.areas;
        for (let a of areas) if (this.activeFilters[a]) return true;
        return false;
      });
      return coaches;
    },
    hasCoaches() {
      return this.$store.getters["coaches/hasCoaches"];
    },
    isCoach() {
      return this.$store.getters["coaches/isCoach"];
    },
    isAuthenticated() {
      return this.$store.getters.isAuthenticated;
    },
  },
  components: { CoachItem, CoachFilter },
  data() {
    return {
      activeFilters: {
        frontend: true,
        backend: true,
        career: true,
      },
      isLoading: false,
      error: null,
    };
  },
  methods: {
    handleFilter(filtered) {
      this.activeFilters = filtered;
    },
    async loadCoaches(refresh = false) {
      this.isLoading = true;
      try {
        await this.$store.dispatch("coaches/loadCoaches", {
          forceRefresh: refresh,
        });
      } catch (err) {
        this.error = err.message || "Something went wrong!";
      }
      this.isLoading = false;
    },
    closeModal() {
      this.error = null;
    },
  },

  created() {
    this.loadCoaches();
  },
};
</script>

<style scoped>
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.controls {
  display: flex;
  justify-content: space-between;
}
</style>
