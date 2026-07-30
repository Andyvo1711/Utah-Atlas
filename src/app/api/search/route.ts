import { NextRequest, NextResponse } from "next/server";
import { searchArticles } from "@/lib/search";
import { toSummary } from "@/lib/articles";
import { paginate } from "@/lib/pagination";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const page = searchParams.get("page") ?? "1";

  const results = searchArticles(query).map(toSummary);
  const pageResult = paginate(results, page, 12);

  return NextResponse.json({
    query,
    totalResults: pageResult.totalItems,
    currentPage: pageResult.currentPage,
    totalPages: pageResult.totalPages,
    results: pageResult.items,
  });
}
