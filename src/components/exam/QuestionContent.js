// Draws a question's content blocks (see src/data/questions.js):
// paragraphs, sub-headings, bullet lists and images, in order.

export default function QuestionContent({ blocks }) {
  return (
    // "@7xl:" = larger text in full-screen mode on wide screens.
    <div className="max-w-[72ch] space-y-2.5 text-[14px] leading-relaxed text-zinc-900 @max-3xl:text-[13px] @7xl:space-y-3.5 @7xl:text-[17px]">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}>{block.text}</p>;

          case "subheading":
            return (
              <h3 key={i} className="pt-1 font-bold">
                {block.text}
              </h3>
            );

          case "list": {
            // ordered: true → numbered list (1, 2, 3…); otherwise bullets
            const List = block.ordered ? "ol" : "ul";
            return (
              <List
                key={i}
                className={`${block.ordered ? "list-decimal" : "list-disc"} space-y-0.5 pl-6`}
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </List>
            );
          }

          case "image":
            return (
              // eslint-disable-next-line @next/next/no-img-element -- local reference image; plain <img> keeps it simple
              <img
                key={i}
                src={block.src}
                alt={block.alt}
                className="max-h-64 w-auto max-w-full border border-zinc-300 bg-white object-contain @7xl:max-h-96"
              />
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
