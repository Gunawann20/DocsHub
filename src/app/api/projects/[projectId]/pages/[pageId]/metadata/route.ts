import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { documentationRepository } from '@/repositories/documentation.repository';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string; pageId: string }> }
) {
  try {
    const { pageId } = await params;
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { title, versionId } = body;

    const result = await documentationRepository.updatePageContent(pageId, versionId, { title });

    return NextResponse.json({
      success: true,
      message: 'Page title updated successfully',
      data: result,
    });
  } catch (error) {
    console.error('[PAGE_METADATA_UPDATE_PUT]', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
