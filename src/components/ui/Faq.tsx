import { PlusIcon } from "@heroicons/react/20/solid";

export interface Question {
  question: string;
  answer: string;
}

/** Questions that open on a click. Works without JavaScript. */
const Faq = ({ items }: { items: Question[] }) => (
  <div className="space-y-3">
    {items.map(({ question, answer }) => (
      <details
        key={question}
        name="faq"
        className="panel group open:border-brand"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
          {question}
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-transform group-open:rotate-45">
            <PlusIcon className="size-5" aria-hidden />
          </span>
        </summary>
        <p className="px-5 pb-5 leading-relaxed text-muted">{answer}</p>
      </details>
    ))}
  </div>
);

export default Faq;
