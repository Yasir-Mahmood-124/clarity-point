import styles from "./ValuesList.module.css";

interface ValuesListProps {
  items: ReadonlyArray<{ name: string; text: string }>;
}

export function ValuesList({ items }: ValuesListProps) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.name}>
          <b>{item.name}</b>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
