import { Brush, Info } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useAppStore } from '@/store/appStore';
export function CanvasPanel() {
  const isCanvasOpen = useAppStore(s => s.isCanvasOpen);
  const setCanvasOpen = useAppStore(s => s.setCanvasOpen);
  const isMobile = useAppStore(s => s.isMobile);
  const CanvasContent = () => (
    <div className="flex flex-col h-full bg-muted/30 p-8 items-center justify-center text-center">
      <div className="p-6 bg-primary/10 rounded-full mb-6">
        <Brush className="w-16 h-16 text-primary" />
      </div>
      <h2 className="text-3xl font-display text-foreground">Visual Canvas</h2>
      <p className="mt-4 text-muted-foreground max-w-sm">
        Your generated designs will appear here in real-time. Start a conversation to bring your ideas to life!
      </p>
      <div className="absolute bottom-8 left-8 right-8 p-4 bg-background/50 border rounded-2xl text-xs text-muted-foreground flex items-start gap-2">
        <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
        <span>
          AI capabilities are subject to usage limits. The number of requests may be restricted across all users within a given time period.
        </span>
      </div>
    </div>
  );
  if (isMobile) {
    return (
      <Sheet open={isCanvasOpen} onOpenChange={setCanvasOpen}>
        <SheetContent side="right" className="p-0 w-full">
          <CanvasContent />
        </SheetContent>
      </Sheet>
    );
  }
  return (
    <div className="w-1/3 border-l h-full">
      <CanvasContent />
    </div>
  );
}