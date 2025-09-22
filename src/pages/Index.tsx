import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Clock, Trophy, Zap } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

const Index = () => {
  const navigate = useNavigate();

  const handlePlayCrossword = () => {
    navigate({ to: "/crossword" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Puzzle Hub
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Home
              </button>
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Daily Challenge
              </button>
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Leaderboard
              </button>
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                About
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Challenge Your Mind with
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Interactive Crosswords
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the ultimate crossword puzzle game with smart hints, daily challenges, 
            and multiple difficulty levels. Perfect for beginners and experts alike!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
              onClick={handlePlayCrossword}
            >
              Play Crossword
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="px-8 py-6 text-lg"
            >
              Daily Challenge
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Hints</h3>
              <p className="text-gray-600">Get letter reveals and word hints when you're stuck</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Timer Challenges</h3>
              <p className="text-gray-600">Race against the clock and track your best times</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Trophy className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Multiple Levels</h3>
              <p className="text-gray-600">Easy, medium, and hard puzzles for all skill levels</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Game Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
                <div className="text-gray-600">Difficulty Levels</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">∞</div>
                <div className="text-gray-600">Daily Puzzles</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
                <div className="text-gray-600">Hint Types</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">✓</div>
                <div className="text-gray-600">Real-time Checking</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Start?</h2>
          <p className="text-xl text-gray-600 mb-8">Join thousands of players enjoying our crossword puzzles</p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
            onClick={handlePlayCrossword}
          >
            Start Playing Now
            <Zap className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      <MadeWithApplaa />
    </div>
  );
};

export default Index;