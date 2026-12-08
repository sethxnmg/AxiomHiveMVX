let counter = 0;
function nextId(prefix) {
    counter += 1;
    return `${prefix}_${counter}`;
}
export const Ids = {
    source: () => nextId("src"),
    claim: () => nextId("clm"),
    hypothesis: () => nextId("hyp"),
    finding: () => nextId("fnd"),
    check: () => nextId("chk"),
    task: () => nextId("tsk"),
    taskContract: () => nextId("tsk"),
    approval: () => nextId("apr"),
    blueprint: () => nextId("blp"),
    auditEvent: () => nextId("aud"),
};
