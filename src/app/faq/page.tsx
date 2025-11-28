import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express), bank transfers, and popular e-wallets such as GoPay, OVO, and DANA."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order has been shipped, you will receive an email with a tracking number and a link to the courier's website. You can use this to track the status of your delivery."
  },
  {
    question: "What is your return policy?",
    answer: "You can return any unworn and unused item within 30 days of purchase for a full refund or exchange. The item must be in its original packaging. Please visit our Shipping & Returns page for more details."
  },
  {
    question: "Do you ship internationally?",
    answer: "Currently, we only ship to addresses within Indonesia. We are working on expanding our shipping options to other countries in the future."
  },
  {
    question: "How do I know what size to choose?",
    answer: "We have a comprehensive Size Guide page that provides detailed measurements and sizing information for all the brands we carry. You can find the link in our website's footer."
  },
   {
    question: "Are all the products you sell authentic?",
    answer: "Yes, we guarantee that all products sold on SepatuHub are 100% authentic. We are authorized retailers for all the brands we feature."
  }
];

export default function FaqPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find answers to common questions about our products, shipping, and policies.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg text-left font-semibold">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
