import { useEffect } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { ArtisanSidebar } from '@/components/ArtisanSidebar';
import { ChatPanel } from '@/components/ChatPanel';
import { CanvasPanel } from '@/components/CanvasPanel';
import { useAppStore } from '@/store/appStore';
import { useIsMobile } from '@/hooks/use-mobile';
import { Toaster } from '@/components/ui/sonner';
export function HomePage() {
  const init = useAppStore(s => s.init);
  const isMobile = useIsMobile();
  const setIsMobile = useAppStore(s => s.setIsMobile);
  useEffect(() => {
    init();
  }, [init]);
  useEffect(() => {
    setIsMobile(isMobile);
  }, [isMobile, setIsMobile]);
  if (isMobile) {
    return (
      <div className="h-screen w-screen bg-background">
        <ArtisanSidebar />
        <ChatPanel />
        <CanvasPanel />
        <Toaster />
      </div>
    );
  }
  return (
    <div className="h-screen w-screen bg-background text-foreground overflow-hidden">
      <ResizablePanelGroup direction="horizontal" className="h-full w-full">
        <ResizablePanel defaultSize={20} minSize={15} maxSize={25}>
          <ArtisanSidebar />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50} minSize={30}>
          <ChatPanel />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={30} minSize={20}>
          <CanvasPanel />
        </ResizablePanel>
      </ResizablePanelGroup>
      <Toaster />
    </div>
  );
}