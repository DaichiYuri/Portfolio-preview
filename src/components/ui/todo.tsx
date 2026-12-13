/** A visible placeholder for content Mahi still has to supply. Grep "TODO(mahi)" to list them all. */
export function Todo({ children }: { children: React.ReactNode }) {
  return (
    <mark className="todo" role="note">
      <strong>TODO(mahi):</strong> {children}
    </mark>
  );
}

/** Wording composed by the site author rather than taken from Mahi's own material: shown with a marker until confirmed. */
export function Inferred({ children }: { children: React.ReactNode }) {
  return (
    <span className="inferred">
      {children}{" "}
      <mark className="todo todo-inline" title="This sentence was inferred, not taken from Mahi's own material">TODO(mahi): confirm</mark>
    </span>
  );
}
