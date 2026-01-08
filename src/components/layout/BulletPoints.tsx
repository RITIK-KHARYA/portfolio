export function BulletPoints() {
  // Different text for each bullet point
  const bulletTexts = [
    "20 y/o",
    "A junior",
    "(Third year student)",
  ];
  
  return (
    <div className="space-y-4 mb-12">
      {bulletTexts.map((text, index) => (
        <div key={index} className="flex items-center gap-2 sm:gap-3">
          <div className="w-2 h-2 rounded-full border-2 border-gray-400 dark:border-gray-600 bg-transparent flex-shrink-0" />
          <div className="border-t border-dashed border-gray-300 dark:border-gray-700 flex-1 max-w-[200px] sm:max-w-[300px]" />
          <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{text}</span>
        </div>
      ))}
    </div>
  );
}

