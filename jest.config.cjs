module.exports = {
  testEnvironment: "jest-fixed-jsdom",

  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],

  transform: {
    "^.+\\.(js|jsx|ts|tsx|mjs)$": "babel-jest",
  },

  transformIgnorePatterns: [
    "node_modules/(?!(react-router|@remix-run/route-pattern|cookie-es|msw|rettime|until-async|@mswjs|@open-draft|@bundled-es-modules|headers-polyfill|strict-event-emitter|outvariant)/)",
  ],
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/**/*.{test,spec}.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/**",
    "!src/config/**",
    "!src/setupTests.js",
  ],

  coverageReporters: ["text", "html", "lcov"],

  coverageThreshold: {
    global: {
      statements: 90,
      functions: 90,
      lines: 90,
    },
  },
};
