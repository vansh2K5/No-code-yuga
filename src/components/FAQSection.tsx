import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly is No-Code Yuga?",
    answer:
      "No-Code Yuga is an innovative competition where students develop fully functional apps from scratch using AI-powered no-code tools — without writing a single line of traditional code. It's about democratizing app development and proving that great ideas can come to life through creativity and modern tools.",
  },
  {
    question: "Do I need programming experience to participate?",
    answer:
      "Absolutely not! That's the beauty of No-Code Yuga. Whether you're a complete beginner or a seasoned developer looking to explore new tools, everyone starts on equal footing. What matters is your creativity, problem-solving skills, and vision.",
  },
  {
    question: "What tools can I use during the competition?",
    answer:
      "Participants can use any AI-powered no-code or low-code platform such as Lovable, Bubble, Webflow, Adalo, or similar tools. The key rule is: no traditional programming languages. We'll provide a detailed list of approved tools before the event.",
  },
  {
    question: "Is this event open to all students?",
    answer:
      "Yes! No-Code Yuga welcomes students from all backgrounds — whether you're in high school, university, or a recent graduate. We believe innovation knows no boundaries, and diverse perspectives make for better solutions.",
  },
  {
    question: "What are the networking opportunities?",
    answer:
      "Beyond the competition, No-Code Yuga offers incredible networking potential. You'll connect with industry mentors, potential employers, fellow innovators, and sponsors who are actively looking for talent. Many participants have found internships, jobs, and co-founders through our events.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-pixel text-[10px] text-accent mb-2 block">
            KNOWLEDGE BASE
          </span>
          <h2 className="font-pixel text-xl md:text-2xl text-foreground mb-4">
            FAQ
          </h2>
          <p className="font-serif text-muted-foreground max-w-xl mx-auto">
            Questions seekers ask on their path to innovation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="stoic-card border-none px-6"
              >
                <AccordionTrigger className="font-serif text-left text-foreground hover:text-accent py-6 hover:no-underline">
                  <span className="flex items-start gap-4">
                    <span className="font-pixel text-[10px] text-accent mt-1">
                      0{index + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="font-serif text-muted-foreground pb-6 pl-10 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
