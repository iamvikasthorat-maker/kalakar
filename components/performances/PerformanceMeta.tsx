interface Props {
  title: string;
  category: string;
  description: string | null;
}

export default function PerformanceMeta({
  title,
  category,
  description,
}: Props) {
  return (
    <div className="mt-3 max-w-2xl">

      <h2 className="text-3xl font-extrabold text-white">
        {title}
      </h2>

      <span className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-violet-200 backdrop-blur">
        {category}
      </span>

      {description && (
        <p className="mt-4 text-base leading-7 text-slate-200">
          {description}
        </p>
      )}

    </div>
  );
}