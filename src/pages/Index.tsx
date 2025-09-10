import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Check, Crown, Users, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import HeroSection from "@/components/HeroSection";
import balenImage from "@/assets/balen.webp";
import sushilaKarkiImage from "@/assets/sushila-karki.jpg";
import harkaSampangImage from "@/assets/harka-sampang.webp";
import sagarDhakalImage from "@/assets/sagar-dhakal.jpg";
import kulmanGhisingImage from "@/assets/kulman-ghising.jpg";

interface Candidate {
  id: string;
  name: string;
  image: string;
}

interface VoteData {
  [key: string]: number;
}

const candidateImages = {
  balen: balenImage,
  sushila: sushilaKarkiImage,
  harka: harkaSampangImage,
  sagar: sagarDhakalImage,
  kulman: kulmanGhisingImage,
};

const candidates: Candidate[] = [
  { id: "balen", name: "Balen", image: candidateImages.balen },
  { id: "sushila", name: "Sushila Karki", image: candidateImages.sushila },
  { id: "harka", name: "Harka Sampang", image: candidateImages.harka },
  { id: "sagar", name: "Sagar Dhakal", image: candidateImages.sagar },
  { id: "kulman", name: "Kulman Ghising", image: candidateImages.kulman },
];

const Index = () => {
  const [hasVoted, setHasVoted] = useState(false);
  const [votedFor, setVotedFor] = useState<string>("");
  const [votes, setVotes] = useState<VoteData>({});
  const [showAdminReset, setShowAdminReset] = useState(false);
  const { toast } = useToast();
  const votingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Check if user has already voted
    const userVote = localStorage.getItem("nepal-pm-vote");
    const storedVotes = localStorage.getItem("nepal-pm-votes");
    
    if (userVote) {
      setHasVoted(true);
      setVotedFor(userVote);
    }
    
    if (storedVotes) {
      setVotes(JSON.parse(storedVotes));
    } else {
      // Initialize votes
      const initialVotes: VoteData = {};
      candidates.forEach(candidate => {
        initialVotes[candidate.id] = 0;
      });
      setVotes(initialVotes);
    }
  }, []);

  const handleGetStarted = () => {
    votingRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleVote = (candidateId: string) => {
    if (hasVoted) return;

    const newVotes = { ...votes };
    newVotes[candidateId] = (newVotes[candidateId] || 0) + 1;
    
    setVotes(newVotes);
    setHasVoted(true);
    setVotedFor(candidateId);
    
    localStorage.setItem("nepal-pm-vote", candidateId);
    localStorage.setItem("nepal-pm-votes", JSON.stringify(newVotes));
    
    const candidate = candidates.find(c => c.id === candidateId);
    toast({
      title: "Vote Counted!",
      description: `Thank you for voting for ${candidate?.name}. Your voice matters!`,
    });
  };

  const getTotalVotes = () => {
    return Object.values(votes).reduce((sum, count) => sum + count, 0);
  };

  const getVotePercentage = (candidateId: string) => {
    const total = getTotalVotes();
    if (total === 0) return 0;
    return ((votes[candidateId] || 0) / total) * 100;
  };

  const handleAdminReset = () => {
    if (window.confirm("Are you sure you want to reset all votes? This action cannot be undone.")) {
      localStorage.removeItem("nepal-pm-vote");
      localStorage.removeItem("nepal-pm-votes");
      setHasVoted(false);
      setVotedFor("");
      const resetVotes: VoteData = {};
      candidates.forEach(candidate => {
        resetVotes[candidate.id] = 0;
      });
      setVotes(resetVotes);
      toast({
        title: "Votes Reset",
        description: "All votes have been reset successfully.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection onGetStarted={handleGetStarted} />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-2 text-center">
            <Crown className="h-6 w-6 text-primary" />
            <h2 className="text-lg md:text-xl font-semibold text-foreground">
              Cast Your Vote
            </h2>
          </div>
        </div>
      </header>

      <main ref={votingRef} className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Instructions */}
        <Card className="mb-8 border-primary/20 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">How to Vote</h2>
            </div>
            <p className="text-muted-foreground">
              Choose your candidate and cast your vote. You can only vote once. Your choice will be saved and contribute to the public tally.
            </p>
          </CardContent>
        </Card>

        {/* Voting Section */}
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-center">Cast Your Vote</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {candidates.map((candidate) => (
              <Card 
                key={candidate.id} 
                className={`transition-all duration-200 hover:shadow-lg ${
                  votedFor === candidate.id ? 'ring-2 ring-primary border-primary' : ''
                } ${hasVoted && votedFor !== candidate.id ? 'opacity-60' : ''}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-border">
                      <img 
                        src={candidate.image} 
                        alt={`${candidate.name} - Candidate for Nepal PM 2025`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardTitle className="text-center text-lg">{candidate.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  {hasVoted ? (
                    votedFor === candidate.id ? (
                      <div className="flex items-center justify-center gap-2 py-2 px-4 bg-primary/10 rounded-lg">
                        <Check className="h-5 w-5 text-primary" />
                        <span className="text-primary font-medium">Your Choice</span>
                      </div>
                    ) : (
                      <div className="text-center py-2 px-4 bg-muted rounded-lg">
                        <span className="text-muted-foreground">Not selected</span>
                      </div>
                    )
                  ) : (
                    <Button 
                      onClick={() => handleVote(candidate.id)}
                      className="w-full"
                      variant="default"
                    >
                      Vote for {candidate.name}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {hasVoted && (
            <div className="mt-6 text-center p-4 bg-primary/10 rounded-lg">
              <div className="flex items-center justify-center gap-2 text-primary font-medium">
                <Check className="h-5 w-5" />
                <span>Thank you for voting! Your vote has been counted.</span>
              </div>
            </div>
          )}
        </section>

        {/* Results Section */}
        <section>
          <h2 className="text-xl font-bold mb-6 text-center">Live Results</h2>
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-center">
                Total Votes: {getTotalVotes()}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {candidates.map((candidate) => {
                const percentage = getVotePercentage(candidate.id);
                const voteCount = votes[candidate.id] || 0;
                
                return (
                  <div key={candidate.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{candidate.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {voteCount} votes ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <Progress 
                      value={percentage} 
                      className="h-3"
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </section>

        {/* Admin Reset (Hidden by default) */}
        <div className="mt-8 text-center">
          <button
            onDoubleClick={() => setShowAdminReset(!showAdminReset)}
            className="text-xs text-muted-foreground opacity-30 hover:opacity-50"
          >
            Admin
          </button>
          {showAdminReset && (
            <div className="mt-2">
              <Button
                onClick={handleAdminReset}
                variant="destructive"
                size="sm"
                className="gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                Reset All Votes
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              <strong>Disclaimer:</strong> This is a public voting platform created for people's voice, not an official election.
            </p>
            <p className="text-xs text-muted-foreground">
              Nepal Gen Z PM Voting 2025 | Community Voice Platform
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;