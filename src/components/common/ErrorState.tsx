type ErrorStateProps = {
  message: string;
};

export default function ErrorState({ message }: ErrorStateProps) {
  return (
    <div
      className="flex min-h-[300px] flex-col items-center justify-center gap-3"
      role="alert"
    >
      <h2 className="text-xl font-semibold text-red-400">
        Something went wrong!
      </h2>

      <p className="text-center text-gray-400">{message}</p>
    </div>
  );
}