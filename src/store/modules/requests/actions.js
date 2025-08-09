const actions = {
  async contactCoach(context, payload) {
    const newRequest = {
      userEmail: payload.email,
      message: payload.message,
    };
    const res = await fetch(
      `https://vue-find-a-coach-61abb-default-rtdb.firebaseio.com/requests/${payload.coachId}.json`,
      {
        method: "POST",
        body: JSON.stringify(newRequest),
      }
    );
    if (!res.ok) {
      const error = new Error(res.message || "Failed to send request.");
      throw error;
    }
    const responseData = await res.json();
    newRequest.id = responseData.name;
    newRequest.coachId = payload.coachId;
    context.commit("addRequest", newRequest);
  },
  async fetchRequests(context) {
    const coachId = context.rootGetters.userId;
    const token = context.rootGetters.token;
    const res = await fetch(
      `https://vue-find-a-coach-61abb-default-rtdb.firebaseio.com/requests/${coachId}.json?auth=${token}`
    );
    const resData = await res.json();
    if (!res.ok) {
      const error = new Error(res.message || "Failed to send request.");
      throw error;
    }
    const requests = [];
    for (let key in resData) {
      requests.push({ coachId, id: key, ...resData[key] });
    }
    context.commit("loadRequests", requests);
  },
};

export default actions;
