export interface TraceRecord {
  readonly id: string;
  readonly timestamp: string;
  readonly change: string;
  readonly rationale: string;
  readonly affected: string[];
  readonly verificationStatus: string;
  readonly unresolved: string[];
}

export class TraceLog {
  private records: TraceRecord[] = [];
  append(record: Omit<TraceRecord, "id" | "timestamp">): TraceRecord {
    const r: TraceRecord = {
      id: `trc_${this.records.length + 1}`,
      timestamp: new Date().toISOString(),
      ...record,
    };
    this.records.push(Object.freeze(r));
    return r;
  }
  all(): readonly TraceRecord[] {
    return this.records;
  }
}
