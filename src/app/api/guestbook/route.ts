// /src/app/api/guestbook/route.ts

import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect'; // 경로가 정확한지 확인
import { Guestbook } from '@/lib/models/Guestbook'; // 경로가 정확한지 확인

/**
 * GET 요청: 방명록 목록을 조회합니다.
 */
export async function GET() {
  console.log('--- API Route GET 요청 수신 ---');
  try {
    await dbConnect();
    console.log('DB 연결 성공.');
    
    // createdAt 기준 최신순 50개 조회
    const entries = await Guestbook.find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    console.log(`방명록 항목 ${entries.length}개 조회 성공.`);
    return NextResponse.json(entries, { status: 200 });
  } catch (error) {
    console.error('API GET 요청 처리 중 치명적인 오류 발생:', error); 
    // Mongoose 관련 에러 발생 시, 500 상태 코드와 함께 오류를 반환합니다.
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

// ----------------------------------------------------

/**
 * POST 요청: 새로운 방명록 항목을 등록합니다.
 * @param request 클라이언트에서 전송된 JSON 데이터를 포함합니다.
 */
export async function POST(request: Request) {
  console.log('--- API Route POST 요청 수신 ---');
  try {
    // 1. 요청 본문(body) 파싱
    const body = await request.json();
    const { name, email, message } = body;

    // 2. 필수 필드 유효성 검사
    if (!name || !message) {
      return NextResponse.json(
        { success: false, error: '이름과 메시지는 필수 항목입니다.' },
        { status: 400 } // Bad Request
      );
    }
    
    // 3. DB 연결
    await dbConnect(); 
    console.log('DB 연결 성공.');

    // 4. 데이터 저장
    const newEntry = await Guestbook.create({ name, email, message });
    console.log('새 방명록 항목 저장 성공:', newEntry._id);

    // 5. 성공 응답 반환: 201 Created 상태와 함께 저장된 객체를 JSON으로 반환
    return NextResponse.json(newEntry, { status: 201 });

  } catch (error) {
    // 6. 오류 응답 반환
    console.error('API POST 요청 처리 중 치명적인 오류 발생:', error);

    // Mongoose Validation Error (스키마 유효성 검사 실패) 처리 예시
    if (error instanceof Error && 'name' in error && error.name === 'ValidationError') {
       return NextResponse.json({ success: false, error: '데이터 유효성 검사에 실패했습니다.' }, { status: 400 });
    }
    
    // 일반적인 서버 오류
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}