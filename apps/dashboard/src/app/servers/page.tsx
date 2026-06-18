import { Button } from "@/components/ui/button";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function ServersPage() {
  const session = await auth();
  if (!session) redirect("/");

  // Mock data for the dashboard UI
  const mockServers = [
    { id: "1", name: "SupportPilot Beta", active: true, ticketCount: 14, icon: "S" },
    { id: "2", name: "Acme Corp Community", active: false, ticketCount: 0, icon: "A" },
    { id: "3", name: "Gaming Hub", active: false, ticketCount: 0, icon: "G" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        
        <header className="flex justify-between items-center pb-6 border-b border-white/10">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Your Servers
            </h1>
            <p className="text-zinc-400 mt-1">Manage BrainDesk AI across your Discord communities.</p>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20 rounded-full px-6">
            + Add New Server
          </Button>
        </header>

        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockServers.map((server) => (
              <div 
                key={server.id} 
                className="group relative flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)] cursor-pointer overflow-hidden"
              >
                {/* Decorative glowing orb */}
                {server.active && (
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-[40px] pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-50" />
                )}

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 flex items-center justify-center text-xl font-bold shadow-inner">
                    {server.icon}
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-lg font-medium tracking-tight group-hover:text-indigo-300 transition-colors">{server.name}</h2>
                    <div className="flex items-center gap-2 mt-1 text-sm text-zinc-400">
                      {server.active ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                          Active
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 rounded-full bg-zinc-600"></span>
                          Not Connected
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Tickets</span>
                    <span className="text-xl font-mono">{server.ticketCount}</span>
                  </div>
                  <Button variant="ghost" className="text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 rounded-full transition-colors">
                    {server.active ? "Manage" : "Connect"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </main>

      </div>
    </div>
  );
}
