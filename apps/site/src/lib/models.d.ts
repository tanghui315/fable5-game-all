import type { Duel, Game, HealthRecord } from '@fable5/schema';

export interface ModelMetadata {
  id: string;
  displayName: string;
  shortName: string;
  vendor: string;
  aliases: string[];
}

export const MODEL_CATALOG: Record<string, ModelMetadata>;
export const MODEL_COMPARE_ORDER: readonly string[];
export function getModelMeta(modelId: string): ModelMetadata | null;
export function modelDisplayName(modelId: string): string;
export function modelShortName(modelId: string): string;
export function modelVendor(modelId: string): string | null;
export function contenderMatchesModel(contenderModel: string, modelId: string): boolean;
export function compareSlug(modelA: string, modelB: string): string;
export function orderComparisonPair<T extends { model: string; count?: number }>(a: T, b: T): [T, T];
export function isDuelLive(
  duel: Duel,
  gamesById: ReadonlyMap<string, Pick<Game, 'status' | 'play'>>,
  health: Readonly<Record<string, Pick<HealthRecord, 'status'>>>,
): boolean;
