/** @type {import('jest').Config} */
const config = {
  testEnvironment: "node",
  collectCoverage: true,
  coverageProvider: "v8",
  clearMocks: true,
  coverageThreshold: {
    global: {
      lines: 80,
    },
  },
};

module.exports = config;
