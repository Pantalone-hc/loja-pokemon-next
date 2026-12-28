module.exports = () => ({
  graphql: {
    config: {
      endpoint: "/graphql",
      shadowCRUD: true,
      landingPage: true,
      depthLimit: 10,
      defaultLimit: 25,
      maxLimit: 100,
    },
  },
})
