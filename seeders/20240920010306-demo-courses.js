'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const courses = require('../utils/courses');
    await queryInterface.bulkInsert('Courses', courses.map(course => ({
      ...course,
      createdAt: new Date(),
      updatedAt: new Date(),
    })), {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Courses', null, {});
  }
};
