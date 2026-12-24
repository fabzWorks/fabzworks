"use client";

import { motion } from "framer-motion";
import Container from "@/components/atoms/Container";
import Badge from "@/components/atoms/Badge";
import Bi from "@/components/atoms/Bi";
import PersonAvatar from "@/components/molecules/PersonAvatar";
import { team } from "@/data/team";
import { ui } from "@/lib/i18n";

const leadershipIntro = {
  en: "Our team brings product, engineering, design and delivery together to build practical software for businesses.",
  ur: "ہماری ٹیم کاروباروں کے لیے عملی سافٹ ویئر بنانے کی خاطر پروڈکٹ، انجینئرنگ، ڈیزائن اور ڈلیوری کو یکجا کرتی ہے۔",
};

export default function CEOMessage() {
  const ceo = team[0];
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <Badge className="mx-auto mb-5 w-fit">
              <Bi t={ui.ceoMessageEyebrow} />
            </Badge>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="card-surface relative overflow-hidden rounded-3xl border p-8 sm:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ background: "var(--accent)" }}
            />
            <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-[auto_1fr] sm:items-start">
              <div className="flex flex-col items-center sm:items-start">
                <PersonAvatar name={ceo.name} photo={ceo.photo} className="h-24 w-24 rounded-3xl shadow-xl ring-1 ring-[var(--border)] sm:h-28 sm:w-28" />
                <p className="mt-4 text-center text-sm font-semibold text-[var(--text)] sm:text-left rtl:sm:text-right">
                  {ceo.name}
                </p>
                <p className="text-center text-xs text-[var(--accent)] sm:text-left rtl:sm:text-right">
                  <Bi t={ceo.role} />
                </p>
              </div>
              <div>
                <p className="text-balance text-lg leading-relaxed text-[var(--text)] sm:text-xl">
                  <Bi t={leadershipIntro} />
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
