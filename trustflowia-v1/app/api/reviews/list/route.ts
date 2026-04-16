import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { MOCK_REVIEWS } from '@/lib/mock-data';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // V1 : si pas connecté, on renvoie les mocks pour la démo
    if (!user) {
      return NextResponse.json({ reviews: MOCK_REVIEWS, source: 'mock' });
    }

    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) throw error;
    return NextResponse.json({ reviews: data || [], source: 'db' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
