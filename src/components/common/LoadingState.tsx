type LoadingStateProps = {
  message?: string;
};

export default function LoadingState({
  message = "Fetching the latest data...",
}: LoadingStateProps) {
  return (
    <div
      className="flex min-h-[300px] flex-col items-center justify-center gap-4"
      role="status"
      aria-live="polite"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

      <p className="text-gray-400">{message}</p>
    </div>
  );
}