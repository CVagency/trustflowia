import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

/**
 * Fetch reviews for a given GMB location.
 * Query param: locationName (e.g. "accounts/123/locations/456")
 */
export async function GET(req: NextRequest) {
  try {
    const locationName = req.nextUrl.searchParams.get('locationName');
    if (!locationName) {
      return NextResponse.json({ error: 'Missing locationName' }, { status: 400 });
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
      `https://mybusiness.googleapis.com/v4/${locationName}/reviews`,
      { headers: { Authorization: `Bearer ${conn.access_token}` } }
    );
    const data = await res.json();

    return NextResponse.json(data);
  } catch (err: any) {
    console.error('GMB reviews error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
