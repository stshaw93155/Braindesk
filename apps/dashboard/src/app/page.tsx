import { Button } from "@/components/ui/button";
import { signIn } from "@/auth";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black selection:bg-indigo-500/30">
      
      {/* Background gradients */}
      <div className="absolute top-0 -translate-y-[10%] w-[1000px] h-[600px] bg-indigo-600/30 blur-[120px] rounded-full pointer-events-none opacity-50 animate-pulse mix-blend-screen" />
      <div className="absolute bottom-0 translate-y-[20%] w-[800px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none opacity-40 mix-blend-screen" />

      {/* Navbar placeholder */}
      <nav className="absolute top-0 w-full flex items-center justify-between p-6 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-xl font-semibold tracking-tight text-white">BrainDesk</span>
        </div>
        <div className="flex items-center gap-4">
          <form action={async () => { "use server"; await signIn("discord", { redirectTo: "/servers" }); }}>
            <Button variant="ghost" type="submit" className="text-zinc-400 hover:text-white">Login</Button>
          </form>
          <a href="/servers">
            <Button className="bg-white text-black hover:bg-zinc-200 rounded-full px-6 font-medium">Dashboard</Button>
          </a>
        </div>
      </nav>

      <main className="flex flex-col items-center justify-center text-center px-4 z-10 w-full max-w-5xl mt-20">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-indigo-300 font-medium mb-8 backdrop-blur-md shadow-xl transition-transform hover:scale-105 cursor-default">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
          Now available for early access
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/40 mb-6 drop-shadow-sm max-w-4xl">
          Automate your Discord <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            Customer Support
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 font-light leading-relaxed">
          BrainDesk AI learns your company's knowledge and acts as a 24/7 AI support employee directly in your Discord server. Reduce tickets by 70%.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
          <form action={async () => { "use server"; await signIn("discord", { redirectTo: "/servers" }); }}>
            <Button type="submit" className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-105 border-none">
              Add to Discord
            </Button>
          </form>
          <Button variant="outline" className="h-14 px-8 text-lg rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm transition-all">
            View Documentation
          </Button>
        </div>

        {/* Fake Discord Window */}
        <div className="mt-20 w-full max-w-4xl rounded-2xl border border-white/10 bg-[#313338]/80 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col transition-transform hover:scale-[1.01] duration-500">
          <div className="h-12 bg-[#2B2D31]/90 flex items-center px-4 border-b border-white/5 gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="text-[#80848E] font-medium text-sm flex items-center gap-2">
              <span className="text-xl">#</span> support
            </div>
          </div>
          <div className="p-6 flex flex-col gap-6 text-left">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex-shrink-0" />
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-white">User</span>
                  <span className="text-xs text-[#80848E]">Today at 2:30 PM</span>
                </div>
                <p className="text-[#DBDEE1] mt-1 text-sm">How do I connect the API? I keep getting a 401 error.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-indigo-400">BrainDesk AI</span>
                  <span className="text-xs text-indigo-400/80 bg-indigo-500/10 px-1 rounded uppercase tracking-wider font-semibold">Bot</span>
                  <span className="text-xs text-[#80848E]">Today at 2:30 PM</span>
                </div>
                <div className="text-[#DBDEE1] mt-1 text-sm bg-[#2B2D31] p-3 rounded-md border border-white/5 border-l-4 border-l-indigo-500 shadow-sm leading-relaxed">
                  A 401 Unauthorized error means your API key is missing or invalid.<br/><br/>
                  1. Go to your Dashboard settings.<br/>
                  2. Generate a new API key.<br/>
                  3. Include it in your request headers as <code className="bg-[#1E1F22] px-1 py-0.5 rounded text-indigo-300">Authorization: Bearer YOUR_KEY</code>.<br/><br/>
                  Check out the <a href="#" className="text-indigo-400 hover:underline">Authentication Docs</a> for more details.
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </main>
    </div>
  );
}
