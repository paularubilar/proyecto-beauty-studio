module.exports = {
  testEnvironment: "jsdom",
  moduleFileExtensions: ["js", "json", "vue"],
  transform: {
    "^.+\\.vue$": "@vue/vue3-jest",
    "^.+\\.js$": "babel-jest"
  },
  moduleNameMapper: {
    // Esta línea es la que soluciona el error "Vue is not defined"
    "@vue/test-utils": "<rootDir>/node_modules/@vue/test-utils/dist/vue-test-utils.cjs.js"
  },
  testMatch: ["**/tests/unit/**/*.spec.(js|jsx|ts|tsx)"],
  transformIgnorePatterns: ["/node_modules/(?!axios)"]
};