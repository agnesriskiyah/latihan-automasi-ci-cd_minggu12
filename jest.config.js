/** @type {import('jest').Config} */
const config = {
  testEnvironment: "node",
  collectCoverage: true,
  coverageProvider: "v8",
  clearMocks: true,
};

module.exports = config;
