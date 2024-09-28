module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define('Course', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: "Course title is required" },
        len: { args: [5, 255], msg: "Course title must be between 5 and 255 characters" },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: { msg: "Course description is required" },
        len: { args: [20, 5000], msg: "Course description must be between 20 and 5000 characters" },
      },
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: "Course category is required" },
      },
    },
    level: {
      type: DataTypes.ENUM('Beginner', 'Intermediate', 'Advanced'),
      allowNull: false,
      validate: {
        isIn: {
          args: [['Beginner', 'Intermediate', 'Advanced']],
          msg: "Level must be one of 'Beginner', 'Intermediate', or 'Advanced'",
        },
      },
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0.0,
      validate: {
        isDecimal: true,
        min: 0,
      },
    },
    duration: {
      type: DataTypes.INTEGER, // Duration in hours
      allowNull: false,
      validate: {
        min: { args: [1], msg: "Duration must be at least 1 hour" },
      },
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: { msg: "Image URL must be valid" },
      },
    },
    instructor: {
      type: DataTypes.STRING, // Instructor name
      allowNull: false,
      validate: {
        notNull: { msg: "Instructor name is required" },
      },
    },
    syllabus: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: { args: [0, 5000], msg: "Syllabus can't exceed 5000 characters" },
      },
    },
    published: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      validate: {
        isDate: true,
      },
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      validate: {
        isDate: true,
        isAfter: {
          args: String(new Date()),
          msg: "End date must be in the future",
        },
      },
    },
  });

  // Associations
  Course.associate = (models) => {
    Course.hasMany(models.Enrollment, { 
      foreignKey: 'courseId',
      as: 'enrollments'
    });
    Course.belongsToMany(models.User, { 
      through: models.Enrollment,
      foreignKey: 'courseId',
      otherKey: 'userId',
      as: 'enrolledStudents'
    });
  };

  return Course;

};
