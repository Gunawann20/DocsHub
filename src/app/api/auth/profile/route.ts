import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { userService } from '@/services/user.service';
import { authService } from '@/services/auth.service';
import bcrypt from 'bcryptjs';

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { name, email, currentPassword, newPassword } = body;
    const userId = session.user.id;

    // If updating password, verify current password first
    if (newPassword) {
      const user = await authService.getUserById(userId);
      const userWithPass = await authService.verifyCredentials({
        email: session.user.email,
        password: currentPassword,
      });

      if (!userWithPass) {
        return NextResponse.json({ success: false, message: 'Password saat ini tidak valid' }, { status: 400 });
      }
    }

    const updateData: any = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (newPassword) updateData.password = newPassword;

    await userService.updateUser(userId, updateData, session.user.id);

    return NextResponse.json({ 
      success: true, 
      message: 'Profil berhasil diperbarui' 
    });
  } catch (error: any) {
    console.error('[PROFILE_PUT]', error);
    return NextResponse.json({ 
      success: false, 
      message: error.message || 'Internal Server Error' 
    }, { status: 500 });
  }
}
