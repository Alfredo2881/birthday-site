const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, 'video.mp4')
});
const upload = multer({ storage });

app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

const ADMIN_PASSWORD = "admin123";

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/admin.html'));
});

app.post('/upload', upload.single('video'), (req, res) => {
  res.send('<p>✅ Video uploaded! <a href="/admin">Back</a></p>');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));