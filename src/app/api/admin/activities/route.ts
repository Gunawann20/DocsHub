import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { activityService } from '@/services/activity.service';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '10');
    const mine = searchParams.get('mine') === 'true';
    const excludeUser = searchParams.get('excludeUser') === 'true';

    // If mine=true, filter by current user. Otherwise (for dashboard), show all.
    const activities = await activityService.getRecentActivities(
      limit, 
      mine ? session.user.id : undefined,
      excludeUser
    );

    return NextResponse.json({
      success: true,
      data: activities,
    });
  } catch (error) {
    console.error('[ACTIVITIES_GET]', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
