export function runCheck(check, claimId, status, notes) {
    return { checkId: check.id, claimId, status, notes };
}
