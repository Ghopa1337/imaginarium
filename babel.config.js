module.exports = function (api) {
  api.cache(true);

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@app': './src/application',
            '@screens': './src/screens',
            '@features': './src/features',
            '@entities': './src/entities',
            '@shared': './src/shared'
          }
        }
      ]
    ]
  };
};
