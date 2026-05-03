import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { userService } from '@/services/user.service';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const users = await userService.getAllUsers();
    return NextResponse.json({ success: true, data: users });
  } catch (error) {
    console.error('[USERS_GET]', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const user = await userService.createUser(body, session.user.id);
    return NextResponse.json({ success: true, data: user });
  } catch (error: any) {
    console.error('[USERS_POST]', error);
    
    // Zod or Custom Validation Errors
    const isValidationError = error.message && (
      error.message.includes('minimal') || 
      error.message.includes('valid') || 
      error.message.includes('diperlukan')
    );

    if (isValidationError || error.code === 'P2002') {
      return NextResponse.json({ 
        success: false, 
        message: error.code === 'P2002' ? 'Email sudah terdaftar' : error.message 
      }, { status: 400 });
    }
    
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
