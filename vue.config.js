const { defineConfig } = require("@vue/cli-service");

if (
  process.env.NODE_ENV === "development" &&
  process.env.VUE_APP_API_URL === undefined
) {
  process.env.VUE_APP_API_URL = "http://127.0.0.1:5000/v1";
}

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: process.env.NODE_ENV === "production" ? "/boinc-ui/" : "/",
});
