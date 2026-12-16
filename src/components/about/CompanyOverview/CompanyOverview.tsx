import { BigText } from "@/components/page/BigText/BigText";

import styles from "./CompanyOverview.module.css";

interface CompanyOverviewProps {
  text: string;
  clientele: { title: string; text: string };
}

/** The company profile's overview, followed by its note on global clientele. */
export function CompanyOverview({ text, clientele }: CompanyOverviewProps) {
  return (
    <div>
      <BigText>{text}</BigText>
      <div className={styles.clientele}>
        <h3 className={styles.title}>{clientele.title}</h3>
        <p className={styles.text}>{clientele.text}</p>
      </div>
    </div>
  );
}
