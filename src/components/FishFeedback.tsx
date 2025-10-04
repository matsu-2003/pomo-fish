interface FishFeedbackProps {
  show: boolean;
}

export default function FishFeedback({ show }: FishFeedbackProps) {
  if (!show) return null;

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 animate-fade-in-out">
      <div className="bg-teal-500 text-white px-6 py-3 rounded-full shadow-xl font-medium flex items-center gap-2">
        <span className="text-2xl">🐠</span>
        <span>+1 Fish</span>
      </div>
    </div>
  );
}
