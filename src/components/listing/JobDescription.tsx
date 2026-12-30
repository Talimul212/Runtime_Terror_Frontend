/** The backend marks headings with "## " and list items with "• ". */
const JobDescription = ({ text }: { text: string }) => (
  <div className="max-w-prose space-y-3 leading-relaxed wrap-anywhere">
    {text.split(/\n+/).map((line, index) => {
      if (line.startsWith("## "))
        return (
          <h3 key={index} className="pt-3 text-lg">
            {line.slice(3)}
          </h3>
        );
      if (line.startsWith("• "))
        return (
          <p key={index} className="flex gap-3">
            <span
              aria-hidden
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
            />
            <span>{line.slice(2)}</span>
          </p>
        );
      return <p key={index}>{line}</p>;
    })}
  </div>
);

export default JobDescription;
