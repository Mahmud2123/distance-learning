const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    profilePhoto: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    fullname: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  });

  // Define associations
  User.associate = (models) => {
    User.hasMany(models.Enrollment, {
      foreignKey: 'userId',
      as: 'enrollments',
    });
    User.belongsToMany(models.Course, {
      through: models.Enrollment,
      foreignKey: 'userId',
      otherKey: 'courseId',
      as: 'enrolledCourses',
    });
  };

  return User;
};
