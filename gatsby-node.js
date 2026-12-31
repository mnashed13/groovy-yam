/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */

exports.onCreateWebpackConfig = ({ actions, plugins, store }) => {
  const { pathPrefix = `` } = store.getState().config || {};
  actions.setWebpackConfig({
    plugins: [
      plugins.define({
        // Newer gatsby-link (pulled by the 2.x tree) expects __BASE_PATH__,
        // which Gatsby 2.3.x does not define itself.
        __BASE_PATH__: JSON.stringify(pathPrefix),
      }),
    ],
  });
};
