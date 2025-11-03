/**
 * Simulates JSON serialization over the network.
 *
 * When data is sent over HTTP, it goes through JSON.stringify() and JSON.parse(),
 * which transforms the data:
 * - Date objects → ISO strings
 * - undefined values → removed from objects
 * - Functions → removed
 *
 * Use this helper in tests with MSW to compare against what actually comes back
 * from mocked API endpoints.
 */
export const asJsonResponse = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};
