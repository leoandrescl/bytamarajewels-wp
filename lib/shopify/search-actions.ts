"use server";

import { getPredictiveSearch, PredictiveSearchResult } from './index';

export async function fetchPredictiveSearch(query: string): Promise<PredictiveSearchResult> {
  if (!query) return { products: [], collections: [] };
  return getPredictiveSearch(query);
}
