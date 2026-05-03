import { NextRequest, NextResponse } from 'next/server';
import { documentationService } from '@/services/documentation.service';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ projectSlug: string; pageSlug: string }> }
) {
  try {
    const { projectSlug, pageSlug } = await params;
    const { searchParams } = new URL(req.url);
    const versionParam = searchParams.get('v');

    const documentation = await documentationService.getPublicDocumentation(
      projectSlug,
      pageSlug,
      versionParam
    );

    if (!documentation) {
      return NextResponse.json({ 
        success: false, 
        message: 'Documentation or version not found' 
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: documentation
    });
  } catch (error: any) {
    console.error('[PUBLIC_DOCS_GET]', error);
    return NextResponse.json({ 
      success: false, 
      message: error.message || 'Internal Server Error' 
    }, { status: 500 });
  }
}
