import { useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Plus, MessageSquare, Trash2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
export function ArtisanSidebar() {
  const sessions = useAppStore(s => s.sessions);
  const activeSessionId = useAppStore(s => s.activeSessionId);
  const createSession = useAppStore(s => s.createSession);
  const switchSession = useAppStore(s => s.switchSession);
  const deleteSession = useAppStore(s => s.deleteSession);
  const isSidebarOpen = useAppStore(s => s.isSidebarOpen);
  const setSidebarOpen = useAppStore(s => s.setSidebarOpen);
  const isMobile = useAppStore(s => s.isMobile);
  const handleCreateSession = () => {
    createSession();
    if (isMobile) setSidebarOpen(false);
  };
  const handleDelete = (e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    deleteSession(sessionId);
  };
  const handleSwitch = (sessionId: string) => {
    switchSession(sessionId);
    if (isMobile) setSidebarOpen(false);
  };
  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-muted/50">
      <div className="p-4 flex justify-between items-center border-b">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
              <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-xl font-display">Artisan AI</h1>
        </div>
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="p-4">
        <Button className="w-full" onClick={handleCreateSession}>
          <Plus className="mr-2 h-4 w-4" /> New Project
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {sessions.map(session => (
            <div
              key={session.id}
              onClick={() => handleSwitch(session.id)}
              className={cn(
                "group flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all duration-200",
                activeSessionId === session.id
                  ? 'bg-primary/20 text-primary-foreground shadow-soft'
                  : 'hover:bg-primary/10'
              )}
            >
              <div className="flex items-start gap-3 overflow-hidden">
                <MessageSquare className="h-5 w-5 mt-1 text-primary/80 flex-shrink-0" />
                <div className="flex flex-col overflow-hidden">
                  <p className="text-sm font-medium truncate text-foreground">
                    {session.title.split('•')[0]}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(session.lastActive), { addSuffix: true })}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => handleDelete(e, session.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t text-xs text-muted-foreground">
        Built with ❤️ at Cloudflare
      </div>
    </div>
  );
  if (isMobile) {
    return (
      <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-80">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    );
  }
  return (
    <div className="w-72 border-r h-full">
      <SidebarContent />
    </div>
  );
}