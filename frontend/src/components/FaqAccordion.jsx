import { useId, useState } from "react";
import { ChevronDown, CircleHelp, Ear, Hourglass, Phone, Smartphone, Smile, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PHONE_DISPLAY, PHONE_LINK, whatsappLink } from "../contact";
import WhatsAppIcon from "./WhatsAppIcon";

// One icon per question, in the order of anasayfa.faqs.items in locales/*.json (device life, "does it make the ear
// lazy", cleaning, phone connection, getting used to it). Extra questions get the question mark.
const ICONS = [Hourglass, Ear, Sparkles, Smartphone, Smile];

function Question({ id, icon: Icon, item, open, onToggle }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border bg-white transition duration-300 hover:border-blue-300 hover:shadow-md motion-reduce:transform-none ${
        open ? "border-blue-300 shadow-md" : "border-gray-200 shadow-sm"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 start-0 w-1.5 origin-top bg-linear-to-b from-brand to-brand-2 transition-transform duration-300 ${
          open ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
        }`}
      />
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          className="flex w-full cursor-pointer items-center gap-4 p-5 text-start"
        >
          <span
            className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl transition duration-300 ${
              open
                ? "bg-brand text-white"
                : "bg-mist text-brand group-hover:bg-brand group-hover:text-white"
            }`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="flex-1 text-lg font-semibold text-blue-900">{item.question}</span>
          <ChevronDown
            className={`h-6 w-6 flex-none text-blue-700 transition-transform duration-300 ${open ? "rotate-180" : "group-hover:translate-y-1"}`}
            aria-hidden="true"
          />
        </button>
      </h3>
      {/* The row grows from 0 to the answer's own height, so it opens smoothly and the text stays in the page for search engines. */}
      <div
        id={`${id}-answer`}
        className={`grid transition-all duration-300 motion-reduce:transition-none ${
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="ps-[84px] pe-5 pb-6 text-lg leading-relaxed text-gray-700 max-sm:ps-5">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqAccordion({ items }) {
  const { t } = useTranslation();
  const id = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.7fr]">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand to-brand-2 p-8 text-white shadow-xl lg:sticky lg:top-28">
          <CircleHelp className="absolute -end-8 -top-8 h-40 w-40 text-white/10" aria-hidden="true" />
          <h2 className="relative mb-4 text-4xl font-bold">{t("anasayfa.faqs.title")}</h2>
          <p className="relative mb-8 text-lg text-white/85">{t("anasayfa.faqs.subtitle")}</p>
          <div className="relative border-t border-white/20 pt-6">
            <p className="text-lg font-bold">{t("anasayfa.faqs.help.title")}</p>
            <p className="mt-1 mb-5 text-white/85">{t("anasayfa.faqs.help.text")}</p>
            <div className="flex flex-col gap-3">
              <a
                href={PHONE_LINK}
                className="flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-bold text-blue-900 transition hover:-translate-y-0.5 hover:bg-blue-100 hover:shadow-lg"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
              <a
                href={whatsappLink(t("anasayfa.whatsapp.message"))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border-2 border-white/60 px-5 py-3 font-bold transition hover:-translate-y-0.5 hover:border-green-700 hover:bg-green-700 hover:shadow-lg"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t("anasayfa.contact.whatsapp")}
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {items.map((item, i) => (
            <Question
              key={item.question}
              id={`${id}-${i}`}
              icon={ICONS[i] ?? CircleHelp}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
