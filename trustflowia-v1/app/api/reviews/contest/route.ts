import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { reviewId, contestDraft, violationType } = await req.json();
    if (!reviewId || !contestDraft) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Log the contest in the database
    const { data, error } = await supabase
      .from('contests')
      .insert({
        review_id: reviewId,
        user_id: user.id,
        contest_draft: contestDraft,
        violation_type: violationType,
        status: 'submitted',
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;

    // Update review status
    await supabase
      .from('reviews')
      .update({ status: 'contested' })
      .eq('id', reviewId);

    return NextResponse.json({ success: true, contest: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
