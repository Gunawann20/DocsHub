import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { activityService } from '@/services/activity.service';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string; versionId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { projectId, versionId } = await params;

    // 1. Update version status to published
    const updatedVersion = await prisma.docVersion.update({
      where: { id: versionId },
      data: { status: 'published' },
    });

    // 2. Log Activity
    await activityService.logActivity({
      actorId: (session.user as any).id,
      projectId,
      action: 'published',
      target: 'version',
      targetId: versionId,
      targetName: updatedVersion.version,
    });

    return NextResponse.json({
      success: true,
      data: updatedVersion,
    });
  } catch (error: any) {
    console.error('[VERSION_PUBLISH_POST]', error);
    return NextResponse.json({ success: false, message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
