const express = require('express');
const router = express.Router();
const { User, Admin, Course, Forum, Chat, Complaint, Enrollment,UserProgress } = require('../models');

// Fetch all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.findAll();
    res.status(200).json(courses);
  } catch (err) { 
    console.log(err);
    
    res.status(500).json({ error: 'Unable to fetch courses' });
  }
});

// Fetch a single course by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const course = await Course.findByPk(id);
    if (course) {
      res.status(200).json(course);
    } else {
      res.status(404).json({ error: 'Course not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Unable to fetch the course' });
  }
});

// Create a new course
router.post('/', async (req, res) => {
  const { title, description, category, level, price, duration, instructor, syllabus, startDate, endDate } = req.body;
  try {
    const newCourse = await Course.create({
      title,
      description,
      category,
      level,
      price,
      duration,
      instructor,
      syllabus,
      startDate,
      endDate,
    });
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ error: 'Unable to create course', details: err.message });
  }
});

// Update an existing course
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  try {
    const course = await Course.findByPk(id);
    if (course) {
      await course.update(updatedData);
      res.status(200).json(course);
    } else {
      res.status(404).json({ error: 'Course not found' });
    }
  } catch (err) {
    res.status(400).json({ error: 'Unable to update course', details: err.message });
  }
});

// Delete a course
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const course = await Course.findByPk(id);
    if (course) {
      await course.destroy();
      res.status(204).json();
    } else {
      res.status(404).json({ error: 'Course not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Unable to delete course' });
  }
});


router.post('/enroll/:courseId', async (req, res) => {
  const { courseId } = req.params;
  const { userId } = req.body;

  try {
    const user = await User.findByPk(userId);
    const course = await Course.findByPk(courseId);

    if (!user || !course) {
      return res.status(404).json({ message: 'User or Course not found' });
    }

    const [enrollment, created] = await Enrollment.findOrCreate({
      where: { userId: userId, courseId: courseId },
      defaults: { status: 'active' },
    });


    if (created) {
      // Create initial user progress when user enrolls
      await UserProgress.create({
        userId: userId,
        courseId: courseId,
        currentLessonIndex: 0,
        progress: 0,
      });
    }
    if (!created) {
      return res.status(400).json({ message: 'User already enrolled in this course' });
    }

    res.status(201).json({ message: 'Enrolled successfully', enrollment });
  } catch (error) {
    res.status(500).json({ message: 'Error enrolling in course', error: error.message });
  }
});

// Get enrolled courses for a user
router.get('/enrolled/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const enrolledCourses = await Course.findAll({
      include: [
        {
          model: Enrollment,
          where: { userId: userId },
          as: 'enrollments',
        },
        {
          model: User,
          as: 'instructorDetails',
          attributes: ['id', 'username', 'fullname', 'email'],
        },
      ],
    });

    res.json(enrolledCourses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrolled courses', error: error.message });
  }
});

// Get course details including lessons
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const course = await Course.findByPk(id, {
      include: [
        { model: Lesson, as: 'lessons', order: [['orderIndex', 'ASC']] },
        { 
          model: User, 
          as: 'instructorDetails', 
          attributes: ['id', 'username', 'fullname', 'email', 'avatar'] 
        }
      ]
    });
    if (course) {
      res.status(200).json(course);
    } else {
      res.status(404).json({ error: 'Course not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Unable to fetch the course' });
  }
});

// Get user progress for a course
// Get user progress for a course
router.get('/:courseId/progress', async (req, res) => {
  const { courseId } = req.params;
  const { userId } = req.query;
  try {
    const progress = await UserProgress.findOne({
      where: { userId, courseId }
    });
    if (progress) {
      res.status(200).json(progress);
    } else {
      res.status(404).json({ error: 'Progress not found' });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Unable to fetch progress' });
  }
});


// Update user progress
router.post('/:courseId/progress', async (req, res) => {
  const { courseId } = req.params;
  const { userId, lessonIndex } = req.body;
  try {
    const course = await Course.findByPk(courseId, {
      include: [{ model: Lesson, as: 'lessons' }]
    });
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    const totalLessons = course.lessons.length;
    const progress = Math.min((lessonIndex / totalLessons) * 100, 100);
    const [userProgress, created] = await UserProgress.findOrCreate({
      where: { userId, courseId },
      defaults: { currentLessonIndex: 0, progress: 0 }
    });
    await userProgress.update({
      currentLessonIndex: lessonIndex,
      progress,
      lastAccessed: new Date()
    });
    res.status(200).json(userProgress);
  } catch (err) {
    res.status(500).json({ error: 'Unable to update progress' });
  }
});




module.exports = router;
