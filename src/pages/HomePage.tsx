import TrainingInputForm from "../components/features/TrainingInput"

const HomePage = () => {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-2">
          Train Like An Athlete
        </h1>
        <p className="text-zinc-400 mb-12">
          Your personalized training plan, powered by AI
          <TrainingInputForm/>
        </p>
      </div>
    </main>
  )
}

export default HomePage