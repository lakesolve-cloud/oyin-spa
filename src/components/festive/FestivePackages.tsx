import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Gift } from "lucide-react";
import { fadeUp } from "@/lib/animations";
import { festivePackages, SpaPackage } from "@/data/services";
import { FESTIVE_DATE_LABEL } from "@/lib/festive";
import { Snowflake } from "./Decorations";

const festiveBookingId = (pkg: SpaPackage) =>
  `festive--${pkg.name}`.toLowerCase().replace(/\s+/g, "-");

const isComplimentary = (line: string) => /^complimentary/i.test(line);

const FestiveCard = ({ pkg, index }: { pkg: SpaPackage; index: number }) => (
  <motion.div
    custom={index}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeUp}
    className="bg-warm-cream flex flex-col shadow-[0_20px_40px_-24px_rgba(0,0,0,0.5)]"
  >
    <div className="px-7 py-6 bg-festive-green text-warm-cream flex items-baseline justify-between gap-4 border-b-2 border-festive-gold">
      <h3 className="font-serif text-xl">{pkg.name}</h3>
      <span className="text-base font-semibold text-festive-gold whitespace-nowrap">{pkg.price}</span>
    </div>
    <ul className="px-7 py-6 space-y-3 flex-1">
      {pkg.includes.map((line) => {
        const gift = isComplimentary(line);
        return (
          <li key={line} className="flex items-start gap-3 text-[15px] leading-relaxed text-warm-charcoal/80">
            {gift ? (
              <Gift size={16} className="mt-1 shrink-0 text-festive-red" />
            ) : (
              <Check size={16} className="mt-1 shrink-0 text-accent" />
            )}
            <span className={gift ? "text-festive-red font-medium" : ""}>{line}</span>
          </li>
        );
      })}
    </ul>
    <div className="px-7 pb-7">
      <Link
        to={`/booking?service=${festiveBookingId(pkg)}`}
        className="inline-flex items-center gap-3 px-8 py-3 text-xs tracking-[0.2em] uppercase bg-festive-red text-warm-cream hover:bg-festive-red-deep transition-colors duration-300"
      >
        Book This Package <ArrowRight size={14} />
      </Link>
    </div>
  </motion.div>
);

/** Full festive package section for the Packages page. */
export const FestivePackagesSection = () => (
  <section id="festive" className="relative py-24 lg:py-32 bg-festive-red-deep overflow-hidden scroll-mt-20">
    <Snowflake className="absolute -top-6 -left-6 w-40 h-40 text-warm-cream/[0.06]" />
    <Snowflake className="absolute bottom-10 -right-10 w-56 h-56 text-warm-cream/[0.06]" />
    <div className="relative container mx-auto px-6 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-xs tracking-[0.3em] uppercase text-festive-gold mb-4">Special Festive Offer</p>
        <h2 className="font-serif font-bold text-3xl md:text-5xl text-warm-cream mb-5">
          Oyin Festive <span className="italic">Indulgence</span>
        </h2>
        <p className="text-[15px] text-warm-cream/80 max-w-xl mx-auto mb-6">
          Unwind, glow and celebrate the season with packages made for gifting, sharing and treating yourself.
        </p>
        <span className="inline-flex items-center gap-2 px-5 py-2 border border-festive-gold/60 text-festive-gold text-xs tracking-[0.2em] uppercase">
          <Snowflake className="w-4 h-4" /> Available {FESTIVE_DATE_LABEL}
        </span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {festivePackages.map((pkg, i) => (
          <FestiveCard key={pkg.name} pkg={pkg} index={i} />
        ))}
      </div>
    </div>
  </section>
);

/** Compact promo for the homepage. */
export const FestivePromo = () => (
  <section className="relative py-20 lg:py-28 bg-festive-red-deep overflow-hidden">
    <Snowflake className="absolute -top-8 right-10 w-48 h-48 text-warm-cream/[0.06]" />
    <div className="relative container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.p custom={0} variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-festive-gold mb-4">
          Season's Greetings
        </motion.p>
        <motion.h2 custom={1} variants={fadeUp} className="font-serif font-bold text-4xl md:text-5xl text-warm-cream mb-6">
          Oyin Festive <span className="italic">Indulgence</span>
        </motion.h2>
        <motion.p custom={2} variants={fadeUp} className="text-[15px] text-warm-cream/80 max-w-md mb-4 leading-relaxed">
          Five festive packages with complimentary hot stone therapy and aromatherapy, the perfect gift for yourself or someone special.
        </motion.p>
        <motion.p custom={3} variants={fadeUp} className="text-sm tracking-[0.15em] uppercase text-festive-gold mb-10">
          {FESTIVE_DATE_LABEL}
        </motion.p>
        <motion.div custom={4} variants={fadeUp}>
          <Link
            to="/packages#festive"
            className="inline-flex items-center gap-3 px-10 py-4 text-xs tracking-[0.2em] uppercase bg-warm-cream text-festive-red-deep hover:bg-festive-gold transition-colors duration-300"
          >
            View Festive Packages <ArrowRight size={14} />
          </Link>
        </motion.div>
      </motion.div>

      <motion.ul initial="hidden" whileInView="visible" viewport={{ once: true }} className="divide-y divide-warm-cream/15 border-y border-warm-cream/15">
        {festivePackages.map((pkg, i) => (
          <motion.li key={pkg.name} custom={i} variants={fadeUp}>
            <Link
              to={`/booking?service=${festiveBookingId(pkg)}`}
              className="group flex items-baseline justify-between gap-6 py-5 text-warm-cream"
            >
              <span className="font-serif text-lg md:text-xl group-hover:text-festive-gold transition-colors">{pkg.name}</span>
              <span className="text-festive-gold font-semibold whitespace-nowrap">{pkg.price}</span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  </section>
);
