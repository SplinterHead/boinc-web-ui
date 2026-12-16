describe("development API URL", () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = originalEnv;
  });

  it.each([
    ["development", undefined, "http://127.0.0.1:5000/v1"],
    ["development", "/custom/v1", "/custom/v1"],
    ["development", "", ""],
    ["production", undefined, undefined],
    ["test", undefined, undefined],
  ])("in %s with VUE_APP_API_URL set to %p", (mode, url, expected) => {
    process.env = { ...originalEnv, NODE_ENV: mode };
    if (url === undefined) {
      delete process.env.VUE_APP_API_URL;
    } else {
      process.env.VUE_APP_API_URL = url;
    }

    jest.isolateModules(() => require("../../vue.config.js"));

    expect(process.env.VUE_APP_API_URL).toBe(expected);
  });
});
