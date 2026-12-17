// Evaluation requests go out as the rtg/a2a payload. Stub servers unwrap it so the tests
// can keep asserting on the flat request fields (action, resource, subject, ...).
// Bodies that are not rtg/a2a (ingestion, etc.) pass through unchanged.
export function unwrapA2a(raw: any): any {
  return raw && raw['rtg/a2a'] ? raw['rtg/a2a'] : raw;
}
