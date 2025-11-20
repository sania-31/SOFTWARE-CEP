require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
mongoose.set('strictQuery', false);
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const usersRoute = require('./routes/users');
const sessionsRoute = require('./routes/sessions');
const chatRoute = require('./routes/chat');
const feedbackRoute = require('./routes/feedback');
const statsRoute = require('./routes/stats');
const Chat = require('./models/Chat');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(cors());
app.use(express.json());

// Connect to MongoDB
const MONGO = process.env.MONGO_URI || '';
if (!MONGO) {
  console.error('MONGO_URI missing in .env');
  process.exit(1);
}

mongoose.connect(MONGO)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => { console.error('MongoDB connect error:', err); process.exit(1); });

// API routes
app.use('/api/users', usersRoute);
app.use('/api/sessions', sessionsRoute);
app.use('/api/chat', chatRoute);
app.use('/api/feedback', feedbackRoute);
app.use('/api/stats', statsRoute);

// health
app.get('/', (req, res) => res.send('DevRoom backend running'));

// Socket.io realtime chat
io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);

  socket.on('sendMessage', async (payload) => {
    // payload: { sender, role, message, sessionId }
    try {
      const saved = await Chat.create({
        sender: payload.sender,
        role: payload.role,
        message: payload.message,
        sessionId: payload.sessionId || null
      });
      io.emit('newMessage', saved);
    } catch (err) {
      console.error('Save chat err', err);
    }
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
