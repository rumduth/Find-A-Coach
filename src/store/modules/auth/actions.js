const API_KEY = "AIzaSyCBBX7pVudalvT2t17hRBO7afwIci0VDuc";
let timer;
const actions = {
  async login(context, payload) {
    const email = payload.email;
    const password = payload.password;
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          returnSecureToken: true,
        }),
      }
    );
    if (!response.ok) {
      const error = new Error(response.message || `Failed to authenticate.`);
      throw error;
    }
    const resData = await response.json();
    const expirationDate = new Date().getTime() + resData.expiresIn * 1000;
    localStorage.setItem("token", resData.idToken);
    localStorage.setItem("userId", resData.localId);
    localStorage.setItem("tokenExpiration", expirationDate);
    if (!timer)
      timer = setTimeout(function () {
        context.dispatch("autoLogout");
      }, resData.expiresIn * 1000);
    context.commit("setUser", {
      token: resData.idToken,
      userId: resData.localId,
      tokenExpiration: resData.expiresIn,
    });
  },
  async signup(context, payload) {
    const email = payload.email;
    const password = payload.password;
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({ email, password, returnSecureToken: true }),
      }
    );
    if (!response.ok) {
      const error = new Error(response.message || `Failed to authenticate.`);
      throw error;
    }
    const resData = await response.json();
    const expirationDate = new Date().getTime() + resData.expiresIn * 1000;
    localStorage.setItem("token", resData.idToken);
    localStorage.setItem("userId", resData.localId);
    localStorage.setItem("tokenExpiration", expirationDate);
    context.commit("setUser", {
      token: resData.idToken,
      userId: resData.localId,
      tokenExpiration: resData.expiresIn,
    });
    if (!timer)
      timer = setTimeout(function () {
        context.dispatch("autoLogout");
      }, resData.expiresIn * 1000);
  },
  logout(context) {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("tokenExpiration");
    clearTimeout(timer);
    context.commit("logout");
  },
  tryLogin(context) {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    const tokenExpiration = localStorage.getItem("tokenExpiration");
    const expiresIn = +tokenExpiration - new Date().getTime();
    if (expiresIn < 0) {
      return;
    }
    timer = setTimeout(function () {
      context.dispatch("autoLogout");
    }, expiresIn);
    if (token && userId) {
      context.commit("setUser", {
        token,
        userId,
        tokenExpiration,
      });
    }
  },
  autoLogout(context) {
    context.dispatch("logout");
    context.commit("setAutoLogout");
  },
};
export default actions;
