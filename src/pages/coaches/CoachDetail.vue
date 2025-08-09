<template>
  <div>
    <section>
      <base-card>
        <h2>{{ fullName }}</h2>
        <h3>${{ rate }}/hour</h3>
      </base-card>
    </section>
    <section>
      <base-card>
        <header>
          <h2>Interested? Reach out now!</h2>
          <base-button link :to="coachContactLink">Contact</base-button>
        </header>
        <router-view></router-view>
      </base-card>
    </section>
    <section>
      <base-card>
        <base-badge
          v-for="area in coach.areas"
          :key="area"
          :type="area"
          :title="area"
        ></base-badge>
        <p>{{ coach.description }}</p></base-card
      >
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return { coach: {} };
  },
  computed: {
    fullName() {
      return this.coach.firstName + " " + this.coach.lastName;
    },
    rate() {
      return this.coach.hourlyRate;
    },
    coachContactLink() {
      return `/coaches/${this.coach.id}/contact`;
    },
  },
  created() {
    const id = this.$route.params.id;
    this.coach = this.$store.getters["coaches/coaches"].find(
      (c) => c.id === id
    );
  },
};
</script>
