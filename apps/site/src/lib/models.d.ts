export interface ModelMetadata {
  id: string;
  displayName: string;
  shortName: string;
  vendor: string;
  aliases: string[];
}

export const MODEL_CATALOG: Record<string, ModelMetadata>;
export function getModelMeta(modelId: string): ModelMetadata | null;
export function modelDisplayName(modelId: string): string;
export function modelShortName(modelId: string): string;
export function modelVendor(modelId: string): string | null;
export function contenderMatchesModel(contenderModel: string, modelId: string): boolean;
export function compareSlug(modelA: string, modelB: string): string;
export function orderComparisonPair<T extends { model: string; count: number }>(a: T, b: T): [T, T];
