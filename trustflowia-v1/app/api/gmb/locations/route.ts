import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

/**
 * List Google My Business locations for the authenticated user.
 * Uses the Business Profile API (v4.9).
 */
export async function GET(req: NextRequest) {
  try {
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

    // 1. Get accounts
    const accountsRes = await fetch(
      'https://mybusinessaccountmanagement.googleapis.com/v1/accounts',
      { headers: { Authorization: `Bearer ${conn.access_token}` } }
    );
    const accountsData = await accountsRes.json();
    const accounts = accountsData.accounts || [];

    // 2. Get locations for each account
    const locations: any[] = [];
    for (const account of accounts) {
      const locRes = await fetch(
        `https://mybusinessbusinessinformation.googleapis.com/v1/${account.name}/locations?readMask=name,title,storefrontAddress,phoneNumbers`,
        { headers: { Authorization: `Bearer ${conn.access_token}` } }
      );
      const locData = await locRes.json();
      if (locData.locations) locations.push(...locData.locations);
    }

    return NextResponse.json({ locations });
  } catch (err: any) {
    console.error('GMB locations error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
