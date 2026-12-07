export interface TraceRecord {
    readonly id: string;
    readonly timestamp: string;
    readonly change: string;
    readonly rationale: string;
    readonly affected: string[];
    readonly verificationStatus: string;
    readonly unresolved: string[];
}
export declare class TraceLog {
    private records;
    append(record: Omit<TraceRecord, "id" | "timestamp">): TraceRecord;
    all(): readonly TraceRecord[];
}
