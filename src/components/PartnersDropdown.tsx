"use client";

import { useState } from "react";

const partnerQuestions = [
  {
    question: "Kush na liçenson dhe mbikëqyr?",
    answer:
      "Jemi të liçensuar plotësisht nga Drejtoria e Përgjithshme e Shërbimeve të Transportit Rrugor (DPSHTRR). Çdo vit kalojmë inspektime të rregullta për të garantuar që plotësojmë të gjitha standardet ligjore dhe profesionale.",
  },
  {
    question: "A ndjekim standarde ndërkombëtare?",
    answer:
      "Po, programi ynë mësimor është i harmonizuar me Direktivën Evropiane për Patentën e Drejtimit. Ndjekim praktikat më të mira nga vendet e BE-së për mësimdhënien e drejtimit dhe sigurisë rrugore.",
  },
  {
    question: "A jeni anëtarë të ndonjë shoqate profesionale?",
    answer:
      "Jemi anëtarë aktivë të Shoqatës së Autoshkollave të Shqipërisë. Kontribuojmë rregullisht në konferenca, trajnime dhe iniciativa për përmirësimin e standardeve të industrisë.",
  },
  {
    question: "A ofroni çmime preferenciale sigurimi?",
    answer:
      "Falë bashkëpunimit tonë me kompanitë kryesore të sigurimit, studentët tanë përfitojnë zbritje deri në 15% për sigurimin e automjetit pas marrjes së patentës.",
  },
  {
    question: "Si garantoni cilësinë e instruktorëve?",
    answer:
      "Të gjithë instruktorët tanë kanë çertifikim kombëtar dhe ndërkombëtar. Ata i nënshtrohen trajnimeve të vazhdueshme çdo 6 muaj dhe vlerësohen rregullisht nga studentët.",
  },
];

export default function PartnersDropdown() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {partnerQuestions.map((item, index) => (
        <div
          key={index}
          className={`rounded-xl overflow-hidden transition-all duration-300 ${
            openIndex === index
              ? "bg-white shadow-lg ring-1 ring-accent/20"
              : "bg-white shadow-sm hover:shadow-md"
          }`}
        >
          <button
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
            className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
          >
            <span
              className={`font-semibold transition-colors duration-300 ${
                openIndex === index ? "text-accent" : "text-primary"
              }`}
            >
              {item.question}
            </span>
            <div
              className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                openIndex === index
                  ? "bg-accent text-white rotate-180"
                  : "bg-neutral-light text-neutral-dark/40"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </button>
          <div
            className={`overflow-hidden transition-all duration-400 ease-in-out ${
              openIndex === index
                ? "max-h-60 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-6 pb-5 border-t border-neutral-light">
              <p className="text-neutral-dark/70 leading-relaxed pt-4">
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
