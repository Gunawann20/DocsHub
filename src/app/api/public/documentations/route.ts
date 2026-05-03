import { NextRequest, NextResponse } from 'next/server';
import { projectService } from '@/services/project.service';

export async function GET(req: NextRequest) {
  try {
    const documentations = await projectService.getPublicDocumentations();

    return NextResponse.json({
      success: true,
      data: documentations
    });
  } catch (error: any) {
    console.error('[PUBLIC_DOCS_LIST_GET]', error);
    return NextResponse.json({ 
      success: false, 
      message: error.message || 'Internal Server Error' 
    }, { status: 500 });
  }
}
