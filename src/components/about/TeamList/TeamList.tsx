import { Photo } from "@/components/ui/Photo/Photo";
import type { TeamMember } from "@/content/about";

import styles from "./TeamList.module.css";

export function TeamList({ members }: { members: readonly TeamMember[] }) {
  return (
    <ul className={styles.list}>
      {members.map((member) => (
        <li key={member.role} className={styles.member}>
          <Photo
            photo={member.photo.key}
            position={member.photo.position}
            className={styles.face}
            sizes="(max-width: 699px) 104px, (max-width: 1239px) 130px, 180px"
          />
          <div>
            <b className={styles.role}>{member.role}</b>
            <p className={styles.text}>{member.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
