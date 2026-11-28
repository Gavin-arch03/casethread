import type { CaseRecord } from "../types";

export const HOME_SHOWCASE_SIZE = 5;

export interface CaseShowcaseState {
  caseIds: string[];
  selectedId: string;
}

export function createCaseShowcase(
  records: readonly CaseRecord[],
  previousIds: readonly string[] = [],
): CaseShowcaseState {
  const candidates = uniqueCases(records);
  const limit = Math.min(HOME_SHOWCASE_SIZE, candidates.length);

  if (!limit) {
    return { caseIds: [], selectedId: "" };
  }

  const previous = new Set(previousIds);
  let best = sampleDiverseCases(candidates, limit);
  let bestDifference = countNewCases(best, previous);

  // Prefer a visibly different refresh while keeping the sample diverse.
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = sampleDiverseCases(candidates, limit);
    const difference = countNewCases(candidate, previous);
    if (difference > bestDifference) {
      best = candidate;
      bestDifference = difference;
    }
    if (bestDifference >= Math.min(2, Math.max(0, candidates.length - limit))) {
      break;
    }
  }

  return {
    caseIds: best.map((record) => record.id),
    selectedId: best[0]?.id ?? "",
  };
}

export function reconcileCaseShowcase(
  state: CaseShowcaseState,
  records: readonly CaseRecord[],
): CaseShowcaseState {
  const candidates = uniqueCases(records);
  const byId = new Map(candidates.map((record) => [record.id, record]));
  const limit = Math.min(HOME_SHOWCASE_SIZE, candidates.length);
  const keptIds = state.caseIds.filter((id) => byId.has(id)).slice(0, limit);
  const selectedId = keptIds.includes(state.selectedId)
    ? state.selectedId
    : keptIds[0] ?? "";

  if (keptIds.length === limit && selectedId === state.selectedId) {
    return state;
  }

  const kept = new Set(keptIds);
  const fill = candidates.filter((record) => !kept.has(record.id));
  const nextIds = [...keptIds, ...fill.map((record) => record.id)].slice(0, limit);

  return {
    caseIds: nextIds,
    selectedId: selectedId || nextIds[0] || "",
  };
}

function uniqueCases(records: readonly CaseRecord[]): CaseRecord[] {
  const seen = new Set<string>();
  return records.filter((record) => {
    if (!record.id || !record.title || seen.has(record.id)) return false;
    seen.add(record.id);
    return true;
  });
}

function sampleDiverseCases(
  candidates: readonly CaseRecord[],
  limit: number,
): CaseRecord[] {
  const groups = new Map<string, CaseRecord[]>();
  candidates.forEach((record) => {
    const key = record.topics[0] ?? "__untagged";
    const group = groups.get(key) ?? [];
    group.push(record);
    groups.set(key, group);
  });

  const shuffledGroups = shuffle([...groups.values()]).map((group) =>
    shuffle(group),
  );
  const selected: CaseRecord[] = [];

  shuffledGroups.forEach((group) => {
    const record = group[0];
    if (record && selected.length < limit) selected.push(record);
  });

  if (selected.length < limit) {
    const selectedIds = new Set(selected.map((record) => record.id));
    const remaining = shuffle(
      candidates.filter((record) => !selectedIds.has(record.id)),
    );
    selected.push(...remaining.slice(0, limit - selected.length));
  }

  return selected.slice(0, limit);
}

function countNewCases(
  candidates: readonly CaseRecord[],
  previous: ReadonlySet<string>,
): number {
  return candidates.reduce(
    (count, record) => count + (previous.has(record.id) ? 0 : 1),
    0,
  );
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}
