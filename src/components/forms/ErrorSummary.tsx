export type ErrorSummaryProps = { count: number; message?: string };

export function ErrorSummary({ count, message }: ErrorSummaryProps) {
  const text =
    message ??
    (count
      ? `${count === 1 ? "1 field needs" : `${count} fields need`} your attention.`
      : "");
  return (
    <div role="alert">
      {text ? (
        <p className="mb-6 rounded-control border-2 border-danger px-4 py-3 font-medium text-danger">
          {text}
        </p>
      ) : null}
    </div>
  );
}
