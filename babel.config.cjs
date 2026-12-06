module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],

  env: {
    test: {
      plugins: [
        ({ types: t }) => ({
          visitor: {
            MetaProperty(path) {
              if (
                path.node.meta.name === "import" &&
                path.node.property.name === "meta"
              ) {
                path.replaceWith(
                  t.valueToNode({
                    env: { BASE_URL: "/" },
                    hot: false,
                  }),
                );
              }
            },
          },
        }),
      ],
    },
  },
};
