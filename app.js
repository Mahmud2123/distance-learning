const express = require('express');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const courseRoutes = require('./routes/course');
const swaggerUi = require('swagger-ui-express');
const adminAuth = require('./routes/adminAuth')
const swaggerDocument = require('./swagger.json');
const db = require('./models/index');
const port = process.env.PORT || 5000;
const cors = require('cors');
const forumRoutes = require('./routes/forum');
const chatRoutes = require('./routes/chat');
const complaintRoutes = require('./routes/complain');
const statsRoutes = require('./routes/admin')


const app = express();
app.use(express.json());
app.use(cors());
// Routes(
app.use('/admin', adminAuth)
app.use('/user', userRoutes);
app.use('/auth', authRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/api/courses', courseRoutes);
app.use('/stat', statsRoutes);

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// 181116168012


//  db.sequelize.sync({ alter: true}).then(() => {
//     console.log("Database synchronized, tables created or updated.");
     app.listen(port, () => { 
          console.log(`Server running on port ${port}`);
       });
  // }).catch(err => {
  //   console.error('Error synchronizing database:', err);
  // });
 