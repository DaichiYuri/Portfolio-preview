// Assembled at runtime (client only) so the address never appears in exported HTML.
const parts = ["moc.liamg", "1002prbk.lapiham"];
export function emailAddress(): string {
  const [domain, user] = parts.map((p) => [...p].reverse().join(""));
  return `${user}@${domain}`;
}
