import mongoose from 'mongoose';

const GuestbookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, '이름을 입력해주세요.'],
    trim: true,
  },
  message: {
    type: String,
    required: [true, '메시지를 입력해주세요.'],
  },
  email: {
    type: String,
    trim: true,
    // email은 선택 사항으로 가정
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Guestbook = mongoose.models.Guestbook || mongoose.model('Guestbook', GuestbookSchema);