import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const error = req.nextUrl.searchParams.get('error');
  const origin = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin;

  if (error || !code) {
    return NextResponse.redirect(`${origin}/onboarding?error=${error || 'no_code'}`);
  }

  try {
    // Exchange code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
        grant_type: 'authorization_code',
      }),
    });

    const tokens = await tokenRes.json();
    if (!tokens.access_token) {
      throw new Error(tokens.error_description || 'Failed to get access token');
    }

    // Get user info
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    const user = await userRes.json();

    // Save tokens in Supabase
    const supabase = createAdminClient();
    await supabase.from('google_connections').upsert(
      {
        email: user.email,
        google_id: user.id,
        name: user.name,
        picture: user.picture,
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
        expires_at: new Date(Date.now() + tokens.expires_in * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'email' }
    );

    return NextResponse.redirect(`${origin}/onboarding?step=select`);
  } catch (err: any) {
    console.error('OAuth callback error:', err);
    return NextResponse.redirect(`${origin}/onboarding?error=${encodeURIComponent(err.message)}`);
  }
}
