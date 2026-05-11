'use strict';

module.exports = lando => ({
  command: 'world',
  describe: 'Prints a friendly greeting',
  usage: '$0 world',
  level: 'tasks',
  run: async () => {
    console.log('Hello World');
  },
});
