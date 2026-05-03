import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { projectService } from '@/services/project.service';
import { CreateProjectSchema } from '@/schemas/project.schema';

export async function GET() {
  try {
    const projects = await projectService.getAllProjects();
    return NextResponse.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    console.error('[PROJECTS_GET]', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validatedData = CreateProjectSchema.safeParse(body);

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

    const project = await projectService.createProject(validatedData.data, session.user.id);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Project berhasil dibuat', 
        data: project 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('[PROJECTS_POST]', error);
    return NextResponse.json({ 
      success: false, 
      message: error.message || 'Internal Server Error' 
    }, { status: 500 });
  }
}
