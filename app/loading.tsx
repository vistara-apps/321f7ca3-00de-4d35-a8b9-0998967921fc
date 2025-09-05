export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-md mx-auto p-4">
        <div className="h-16 w-16 bg-white bg-opacity-20 rounded-full mx-auto"></div>
        <div className="h-8 bg-white bg-opacity-20 rounded w-3/4 mx-auto"></div>
        <div className="h-12 bg-white bg-opacity-20 rounded-full"></div>
        <div className="h-48 bg-white bg-opacity-20 rounded-lg"></div>
        <div className="flex gap-4 justify-center">
          <div className="h-12 w-24 bg-white bg-opacity-20 rounded-full"></div>
          <div className="h-12 w-24 bg-white bg-opacity-20 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
