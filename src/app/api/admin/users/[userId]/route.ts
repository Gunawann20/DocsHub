import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { userService } from '@/services/user.service';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const user = await userService.updateUser(userId, body, session.user.id);
    return NextResponse.json({ success: true, data: user });
  } catch (error: any) {
    console.error('[USER_PUT]', error);
    
    const isValidationError = error.message && (
      error.message.includes('minimal') || 
      error.message.includes('valid')
    );

    if (isValidationError) {
      return NextResponse.json({ success: false, message: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Don't allow deleting self
    if (userId === session.user.id) {
      return NextResponse.json({ success: false, message: 'Anda tidak bisa menghapus akun sendiri' }, { status: 400 });
    }

    await userService.deleteUser(userId, session.user.id);
    return NextResponse.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('[USER_DELETE]', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
