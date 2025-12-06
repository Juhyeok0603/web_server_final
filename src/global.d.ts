// global.d.ts 또는 src/types/global.d.ts

import { Mongoose } from 'mongoose';

// Mongoose 캐싱을 위한 전역 객체 타입 정의
declare global {
  var mongoose: { 
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  }
}

// 이 파일을 모듈로 간주하도록 비워둡니다.
export {};