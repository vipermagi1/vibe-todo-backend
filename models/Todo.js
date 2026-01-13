const mongoose = require('mongoose');

// 할 일(Todo) 스키마 정의
const todoSchema = new mongoose.Schema(
  {
    // 할 일 내용
    title: {
      type: String,
      required: true,
      trim: true,
    },
    // 완료 여부
    done: {
      type: Boolean,
      default: false,
    },
    // (선택) 메모/설명
    description: {
      type: String,
      default: '',
      trim: true,
    },
    // (선택) 마감 기한
    dueDate: {
      type: Date,
    },
  },
  {
    // createdAt, updatedAt 자동 관리
    timestamps: true,
  }
);

// 모델 이름은 'Todo' 컬렉션 이름은 기본적으로 'todos'
const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;


