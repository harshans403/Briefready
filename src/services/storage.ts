import type { BriefReadySessionRecord } from '../types/briefready';

/**
 * Storage repository interface designed for seamless future Supabase integration.
 * MVP uses in-memory React state only (no database required).
 */
export interface BriefStorageAdapter {
  saveSession(record: BriefReadySessionRecord): Promise<BriefReadySessionRecord>;
  loadSession(): Promise<BriefReadySessionRecord | null>;
  clearSession(): Promise<void>;
}

let inMemorySession: BriefReadySessionRecord | null = null;

export const sessionStorageAdapter: BriefStorageAdapter = {
  async saveSession(record: BriefReadySessionRecord) {
    const stamped: BriefReadySessionRecord = {
      ...record,
      savedAt: new Date().toISOString(),
    };
    inMemorySession = structuredClone(stamped);
    return stamped;
  },

  async loadSession() {
    return inMemorySession ? structuredClone(inMemorySession) : null;
  },

  async clearSession() {
    inMemorySession = null;
  },
};
