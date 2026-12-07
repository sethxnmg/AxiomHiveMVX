export class TraceLog {
    records = [];
    append(record) {
        const r = {
            id: `trc_${this.records.length + 1}`,
            timestamp: new Date().toISOString(),
            ...record,
        };
        this.records.push(Object.freeze(r));
        return r;
    }
    all() {
        return this.records;
    }
}
