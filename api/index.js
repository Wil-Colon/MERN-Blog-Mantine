const express = require('express');
const app = express();
const db = require('./db');
const port = process.env.PORT || 3000;
const userRoutes = require('./routes/user.route');
const authRoutes = require('./routes/auth.route');
const profileRoutes = require('./routes/profile.route');
const blogRoutes = require('./routes/blog.route');
const cors = require('cors');

app.use(cors());
app.use(express.json());

db();

app.use('/api/user', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/blog', blogRoutes);

app.use(express.static('client/dist'));

app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'dist', 'index.html'));
});

app.listen(port, () => {
    console.log(`Server running in port ${port}`);
});
