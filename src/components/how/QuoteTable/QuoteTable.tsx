import styles from "./QuoteTable.module.css";

interface QuoteTableProps {
  columns: readonly [string, string];
  rows: ReadonlyArray<{ part: string; meaning: string }>;
}

/** The parts of a written quote. Reflows to stacked rows on phones. */
export function QuoteTable({ columns, rows }: QuoteTableProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">{columns[0]}</th>
          <th scope="col">{columns[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.part}>
            <th scope="row">{row.part}</th>
            <td>{row.meaning}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
