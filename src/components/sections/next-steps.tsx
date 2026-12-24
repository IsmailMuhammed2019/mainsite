const STEPS = [
  "You tell us the problem in your own words.",
  "We ask what data you have.",
  "We suggest a sensible first step.",
];

/** Says what happens after someone writes, which is what stops many people writing. */
export function NextSteps() {
  return (
    <div className="mt-5">
      <h3 className="mb-4 text-row-title font-bold">What happens next</h3>
      <ol className="border-t border-violet-soft">
        {STEPS.map((step, index) => (
          <li key={step} className="flex items-baseline gap-4 border-b border-violet-soft py-4">
            <span className="font-wide text-name font-bold text-lilac">{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
