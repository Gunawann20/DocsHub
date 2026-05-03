import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { activityService } from '@/services/activity.service';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { projectId } = await params;
    const { version } = await req.json();

    if (!version) {
      return NextResponse.json({ success: false, message: 'Version name is required' }, { status: 400 });
    }

    // Check if version already exists
    const existing = await prisma.docVersion.findFirst({
      where: { projectId, version },
    });

    if (existing) {
      return NextResponse.json({ success: false, message: 'Version already exists' }, { status: 400 });
    }

    // 1. Get latest version to copy from
    const latestVersion = await prisma.docVersion.findFirst({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      include: {
        sections: true,
        pageVersions: true,
      }
    });

    // 2. Create new version
    const newVersion = await prisma.docVersion.create({
      data: {
        projectId,
        version,
        status: 'draft',
      },
    });

    // 3. If there was a previous version, clone the structure
    if (latestVersion) {
      // Mapping for section IDs (Old ID -> New ID)
      const sectionMapping: Record<string, string> = {};

      // Clone Sections
      for (const section of latestVersion.sections) {
        const newSection = await prisma.docSection.create({
          data: {
            versionId: newVersion.id,
            title: section.title,
            slug: section.slug,
            sortOrder: section.sortOrder,
            description: section.description,
          }
        });
        sectionMapping[section.id] = newSection.id;
      }

      // Clone PageLinks (DocPageVersion)
      const pageMapping: Record<string, string> = {};
      const newPageVersions = [];

      // Pass 1: Create all new page versions
      for (const pv of latestVersion.pageVersions) {
        const newPv = await prisma.docPageVersion.create({
          data: {
            versionId: newVersion.id,
            pageId: pv.pageId,
            sectionId: sectionMapping[pv.sectionId] || pv.sectionId, 
            editorId: pv.editorId,
            title: pv.title,
            slug: pv.slug,
            sortOrder: pv.sortOrder,
            content: pv.content,
            inheritedFromId: pv.id,
          }
        });
        pageMapping[pv.id] = newPv.id;
        newPageVersions.push({ oldId: pv.id, newId: newPv.id, oldParentId: pv.parentId });
      }

      // Pass 2: Update parentId to point to the NEW versions
      for (const item of newPageVersions) {
        if (item.oldParentId && pageMapping[item.oldParentId]) {
          await prisma.docPageVersion.update({
            where: { id: item.newId },
            data: { parentId: pageMapping[item.oldParentId] }
          });
        }
      }
    }

    // 4. Log activity
    await activityService.logActivity({
      actorId: (session.user as any).id,
      projectId,
      action: 'created',
      target: 'version',
      targetId: newVersion.id,
      targetName: newVersion.version,
    });

    return NextResponse.json({
      success: true,
      data: newVersion,
    });
  } catch (error: any) {
    console.error('[VERSIONS_POST]', error);
    return NextResponse.json({ 
      success: false, 
      message: error.message || 'Internal Server Error' 
    }, { status: 500 });
  }
}
