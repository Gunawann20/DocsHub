import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { projectService } from '@/services/project.service';
import { UpdateProjectSchema } from '@/schemas/project.schema';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const project = await projectService.getProjectById(projectId);

    if (!project) {
      return NextResponse.json(
        { success: false, message: 'Project tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error('[PROJECT_GET_BY_ID]', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validatedData = UpdateProjectSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Validation Error', 
          errors: validatedData.error.flatten().fieldErrors 
        },
        { status: 400 }
      );
    }

    const project = await projectService.updateProject(projectId, validatedData.data, session.user.id);

    return NextResponse.json({
      success: true,
      message: 'Project berhasil diperbarui',
      data: project,
    });
  } catch (error: any) {
    console.error('[PROJECT_PUT]', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    await projectService.deleteProject(projectId, session.user.id);

    return NextResponse.json({
      success: true,
      message: 'Project berhasil dihapus',
    });
  } catch (error: any) {
    console.error('[PROJECT_DELETE]', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
