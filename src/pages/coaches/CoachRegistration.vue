<template>
  <section>
    <base-card>
      <h2>Register as a coach now!</h2>
      <coach-form @save-data="handleSaveCoach"></coach-form
    ></base-card>
  </section>
</template>

<script>
import { defineAsyncComponent } from "vue";

const CoachForm = defineAsyncComponent(() =>
  import("@/components/coaches/CoachForm.vue")
);

export default {
  components: { CoachForm },
  methods: {
    handleSaveCoach(data) {
      this.$store.dispatch("coaches/registerCoach", data);
      this.$router.replace("/");
    },
  },
};
</script>
