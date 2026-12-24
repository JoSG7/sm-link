import { ReactNode, useId, useState } from 'react'
import { motion, AnimatePresence } from "framer-motion"

type AccordionItem = {
  title: ReactNode | string
  content: ReactNode | string;
}


export function Accordion({ items, buttonClass = "" }: { items: AccordionItem[], buttonClass?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const accordionId = useId()

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index))
  }

  return (
    <div className="w-full">
      {items.map((item, index) => {

        return (
          <section className="w-full"
            key={index}>

            <button className={`w-full ${buttonClass}`}
              type='button'
              aria-expanded={openIndex === index}
              aria-controls={`${accordionId}-panel-${index}`}
              onClick={() => {
                toggle(index)
              }}>

              {item.title}
            </button>

            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  id={`${accordionId}-panel-${index}`}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-y-auto max-h-[55vh] scrollbar-none lg:max-h-[75vh]"
                >
                  {item.content}
                </motion.div>
              )}
            </AnimatePresence>

          </section>
        )

      })}
    </div>
  );
}



