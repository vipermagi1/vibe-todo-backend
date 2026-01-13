const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

// dotenv 설정 (명시적으로 .env 파일 경로 지정)
require('dotenv').config({ path: path.join(__dirname, '.env') });

const todoRouter = require('./routes/todos');

const app = express();
// 포트 번호를 5500번으로 고정 (환경변수로 변경 가능)
const PORT = process.env.PORT || 5500;

// MongoDB 연결 URI (필요에 따라 수정하세요)
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://localhost:27017/todo-backend';

// 환경변수 로드 확인 (디버깅용)
console.log('🔍 환경변수 확인:');
console.log('  MONGO_URI:', process.env.MONGO_URI ? '✅ 로드됨' : '❌ 로드 안됨');
if (process.env.MONGO_URI) {
  // 보안을 위해 URI의 일부만 표시
  const uriPreview = process.env.MONGO_URI.replace(/\/\/.*@/, '//***:***@');
  console.log('  URI 미리보기:', uriPreview);
}

// CORS 설정
const corsOptions = {
  origin: process.env.FRONTEND_URL || '*', // 프론트엔드 URL (환경 변수로 설정 가능)
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true, // 쿠키/인증 정보 허용
};

app.use(cors(corsOptions));
app.use(express.json());

// /api/todos 경로에 Todo 라우터 연결
app.use('/api/todos', todoRouter);
console.log('✅ /api/todos 라우터 등록 완료');

// 기본 헬스 체크용 엔드포인트
app.get('/', (req, res) => {
  res.json({ message: 'Todo Backend Node.js 서버가 정상 동작 중입니다.' });
});

// MongoDB 연결 후 서버 시작
async function startServer() {
  try {
    await mongoose.connect(MONGO_URI, {
      // mongoose 6 이상에서는 대부분 기본값이지만, 명시적으로 적어두어도 됩니다.
    });
    console.log('✅ 몽고디비 연결 성공');

    app.listen(PORT, () => {
      console.log(`✅ Todo Backend 서버가 포트 ${PORT}에서 실행 중입니다.`);
      console.log(`✅ API 엔드포인트: http://localhost:${PORT}/api/todos`);
    });
  } catch (error) {
    console.error('❌ 몽고디비 연결 실패:', error.message);
    console.error('⚠️  MongoDB 없이도 서버는 시작됩니다. (데이터는 저장되지 않음)');
    
    // MongoDB 연결 실패해도 서버는 시작 (개발 환경용)
    app.listen(PORT, () => {
      console.log(`⚠️  Todo Backend 서버가 포트 ${PORT}에서 실행 중입니다. (MongoDB 미연결)`);
      console.log(`✅ API 엔드포인트: http://localhost:${PORT}/api/todos`);
    });
  }
}

startServer();


