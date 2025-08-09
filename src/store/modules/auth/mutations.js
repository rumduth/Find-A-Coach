const mutations = {
  setUser(state, payload) {
    state.token = payload.token;
    state.userId = payload.userId;
    state.didAutoLogout = false;
  },
  logout(state) {
    state.token = null;
    state.userId = null;
    state.tokenExpiration = null;
  },
  setAutoLogout(state) {
    state.didAutoLogout = true;
  },
};
export default mutations;
