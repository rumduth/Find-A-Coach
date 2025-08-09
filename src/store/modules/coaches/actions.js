const actions = {
  async registerCoach(context, data) {
    const userId = context.rootGetters.userId;
    const coachData = {
      firstName: data.first,
      lastName: data.last,
      description: data.desc,
      hourlyRate: data.rate,
      areas: data.areas,
    };
    const token = context.rootGetters.token;
    const response = await fetch(
      `https://vue-find-a-coach-61abb-default-rtdb.firebaseio.com/coaches/${userId}.json?auth=${token}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(coachData),
      }
    );
    if (!response.ok) {
      //error
      const error = new Error(response.message || "Failed to fetch!");
      throw error;
    }
    context.commit("registerCoach", { ...coachData, id: userId });
  },
  async loadCoaches(context, payload) {
    const shouldUpdate = context.getters.shouldUpdate || payload.forceReload;
    if (!shouldUpdate) return;
    const response = await fetch(
      `https://vue-find-a-coach-61abb-default-rtdb.firebaseio.com/coaches.json`
    );
    const resData = await response.json();
    if (!response.ok) {
      const error = new Error(response.message || "Failed to fetch!");
      throw error;
    }
    const coaches = [];
    for (let key in resData) {
      coaches.push({ id: key, ...resData[key] });
    }
    context.commit("setCoaches", coaches);
    context.commit("setFetchTimestamp");
  },
};

export default actions;
