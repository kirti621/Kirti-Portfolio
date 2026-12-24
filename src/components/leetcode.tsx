import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const LEETCODE_CARD_URL =
  "https://leetcard.jacoblin.cool/kirti__9824?theme=dark&font=Tiro%20Kannada";

export const LeetCode = () => {
  return (
    <SectionWrapper idName="leetcode">
      <>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Problem-solving activity</p>
          <h2 className={styles.sectionHeadText}>LeetCode Dashboard.</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://leetcode.com/u/kirti__9824/"
            target="_blank"
            rel="noreferrer noopener"
            className="block w-full max-w-3xl overflow-hidden rounded-2xl shadow-card transition-transform duration-300 hover:-translate-y-1"
            aria-label="Visit Kirti's LeetCode profile"
          >
            <img
              src={LEETCODE_CARD_URL}
              alt="LeetCode statistics for kirti__9824"
              className="w-full h-auto"
              loading="lazy"
            />
          </a>
        </motion.div>
      </>
    </SectionWrapper>
  );
};
