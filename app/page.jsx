import PhotoOfTheDay from "@/components/PhotoOfTheDay";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white p-12">
      
      {/* Simple Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Junoon Tech Task</h1>
        <p className="text-xl text-gray-400">
          Completed by Madhur_2024UCA3056
        </p>
      </div>

      {/* YOUR TASK: Photo of the Day */}
      <div className="flex flex-col items-center justify-center gap-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Photo of the Day</h2>
          <p className="text-gray-400 mb-8">
            Powered by Custom API & shadcn/ui
          </p>
        </div>
        
        {/* The Component You Built */}
        <PhotoOfTheDay />
      </div>

      {/* Footer Note */}
      <div className="text-center mt-24 text-gray-600 text-sm">
        <p>Original homepage content is hidden to prevent database errors.</p>
      </div>
      
    </main>
  );
}