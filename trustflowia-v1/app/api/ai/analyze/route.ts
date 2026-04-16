import { NextRequest, NextResponse } from 'next/server';
import { analyzeReview } from '@/lib/anthropic';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { reviewText, reviewRating, reviewerName, businessName, businessType, businessContext } = body;

    if (!reviewText || !reviewerName || !businessName) {
      return NextResponse.json(
        { error: 'Missing required fields: reviewText, reviewerName, businessName' },
        { status: 400 }
      );
    }

    const analysis = await analyzeReview({
      reviewText,
      reviewRating: reviewRating ?? 1,
      reviewerName,
      businessName,
      businessType,
      businessContext,
    });

    return NextResponse.json(analysis);
  } catch (err: any) {
    console.error('AI analysis error:', err);
    return NextResponse.json(
      { error: err.message || 'Analysis failed' },
      { status: 500 }
    );
  }
}
