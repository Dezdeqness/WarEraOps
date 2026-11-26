module.exports = {
  presets: [
    'module:@react-native/babel-preset',
    [
      'react-strict-dom/babel-preset',
      {
        platform: 'native',
      },
    ],
  ],
};