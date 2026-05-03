import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { documentationService } from '@/services/documentation.service';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { versionId, sectionId, title } = body;

    if (!versionId || !sectionId || !title) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    const result = await documentationService.createNewPage({
      projectId,
      versionId,
      sectionId,
      userId: session.user.id,
      title,
    });

    return NextResponse.json({
      success: true,
      message: 'Page created successfully',
      data: result,
    });
  } catch (error: any) {
    console.error('[PAGE_CREATE_POST]', error);
    return NextResponse.json({ success: false, message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
