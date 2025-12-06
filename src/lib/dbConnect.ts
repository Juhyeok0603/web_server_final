// /src/lib/dbConnect.ts

import mongoose from 'mongoose';

// 전역 객체의 타입이 global.d.ts에서 확장되었으므로 타입 에러가 사라집니다.
let cached = global.mongoose;

// 캐시가 없으면 초기화
if (!cached) {
  // global.d.ts에서 정의한 타입과 일치하도록 초기화
  cached = global.mongoose = { conn: null, promise: null };
}

export async function dbConnect() {
  if (cached.conn) {
    console.log('--- 기존 DB 연결 사용 ---');
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      // uri에 명시했으므로 기본적으로 필요 없지만, 안정성을 위해 MONGODB_URI 사용
    };

    const MONGODB_URI = process.env.MONGODB_URI;

    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI 환경 변수가 정의되어 있지 않습니다.');
    }

    // 새 연결 시도
    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log('--- 새로운 DB 연결 성공 ---');
      return mongoose;
    });
  }

  try {
    // promise가 이미 있으면 대기
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    // 연결 실패 시 promise 초기화
    cached.promise = null;
    throw e;
  }
}