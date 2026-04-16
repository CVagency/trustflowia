import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

/**
 * Publish a reply to a GMB review.
 * Body: { reviewName: string, comment: string }
 */
export async function POST(req: NextRequest) {
  try {
    const { reviewName, comment } = await req.json();
    if (!reviewName || !comment) {
      return NextResponse.json({ error: 'Missing reviewName or comment' }, { status: 400 });
    }

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { data: conn } = await supabase
      .from('google_connections')
      .select('access_token')
      .eq('email', user.email)
      .single();

    if (!conn?.access_token) {
      return NextResponse.json({ error: 'Google not connected' }, { status: 403 });
    }

    const res = await fetch(
      `https://mybusiness.googleapis.com/v4/${reviewName}/reply`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${conn.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ comment }),
      }
    );

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`GMB reply failed: ${err}`);
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error('GMB reply error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
