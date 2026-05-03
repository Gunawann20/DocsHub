import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { documentationService } from '@/services/documentation.service';
import { documentationRepository } from '@/repositories/documentation.repository';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string; pageId: string }> }
) {
  try {
    const { pageId } = await params;
    const { searchParams } = new URL(req.url);
    const versionId = searchParams.get('v');

    if (!versionId) {
      return NextResponse.json({ success: false, message: 'Version ID is required' }, { status: 400 });
    }

    const contentData = await documentationRepository.getPageContent(pageId, versionId);

    return NextResponse.json({
      success: true,
      data: contentData,
    });
  } catch (error) {
    console.error('[PAGE_CONTENT_GET]', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}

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
    const { versionId, content } = body;

    if (!versionId || content === undefined) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    // 1. Check if version is published (Safety Lock)
    const version = await documentationRepository.getVersionById(versionId);
    if (!version) {
      return NextResponse.json({ success: false, message: 'Version not found' }, { status: 404 });
    }

    if (version.status === 'published') {
      return NextResponse.json({ success: false, message: 'Published versions are read-only' }, { status: 403 });
    }

    // 2. Perform update
    try {
      await documentationService.updatePageContent(pageId, versionId, content);
    } catch (error: any) {
      if (error.code === 'P2025') {
        return NextResponse.json({ success: false, message: 'Page version not found' }, { status: 404 });
      }
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: 'Content updated successfully',
    });
  } catch (error: any) {
    console.error('[PAGE_CONTENT_PUT]', error);
    return NextResponse.json({ success: false, message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string; pageId: string }> }
) {
  try {
    const { pageId } = await params;
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Import repository directly for simple delete
    const { documentationRepository } = await import('@/repositories/documentation.repository');
    await documentationRepository.deletePage(pageId);

    return NextResponse.json({
      success: true,
      message: 'Page deleted successfully',
    });
  } catch (error: any) {
    console.error('[PAGE_DELETE]', error);
    return NextResponse.json({ success: false, message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
