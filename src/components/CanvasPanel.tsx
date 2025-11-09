import { Brush, Info, Loader2 } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useAppStore } from '@/store/appStore';
import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
export function CanvasPanel() {
  const isCanvasOpen = useAppStore(s => s.isCanvasOpen);
  const setCanvasOpen = useAppStore(s => s.setCanvasOpen);
  const isMobile = useAppStore(s => s.isMobile);
  const messages = useAppStore(s => s.messages);
  const isProcessing = useAppStore(s => s.isProcessing);
  const lastImageMessage = useMemo(() => {
    return [...messages].reverse().find(msg => msg.imageUrl);
  }, [messages]);
  const isGeneratingImage = useMemo(() => {
    if (!isProcessing) return false;
    const lastUserMessage = [...messages].reverse().find(msg => msg.role === 'user');
    if (!lastUserMessage) return false;
    // A simple heuristic: if the last message was from the user and we are processing,
    // assume an image might be generating if the prompt sounds visual.
    const visualKeywords = ['logo', 'design', 'image', 'illustration', 'draw', 'create', 'visual'];
    return visualKeywords.some(keyword => lastUserMessage.content.toLowerCase().includes(keyword));
  }, [isProcessing, messages]);
  const CanvasContent = () => (
    <div className="flex flex-col h-full bg-muted/30 p-8 items-center justify-center text-center relative overflow-hidden">
      <AnimatePresence mode="wait">
        {isGeneratingImage && !lastImageMessage ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-sm"
          >
            <Skeleton className="aspect-square w-full rounded-2xl" />
            <div className="flex items-center justify-center mt-4 text-muted-foreground">
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              <p>Generating your masterpiece...</p>
            </div>
          </motion.div>
        ) : lastImageMessage?.imageUrl ? (
          <motion.div
            key={lastImageMessage.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full h-full flex items-center justify-center"
          >
            <motion.img
              layoutId={`canvas-image-${lastImageMessage.id}`}
              src={lastImageMessage.imageUrl}
              alt="Generated visual"
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="p-6 bg-primary/10 rounded-full mb-6 inline-block">
              <Brush className="w-16 h-16 text-primary" />
            </div>
            <h2 className="text-3xl font-display text-foreground">Visual Canvas</h2>
            <p className="mt-4 text-muted-foreground max-w-sm">
              Your generated designs will appear here in real-time. Start a conversation to bring your ideas to life!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-8 left-8 right-8 p-4 bg-background/50 border rounded-2xl text-xs text-muted-foreground flex items-start gap-2 backdrop-blur-sm">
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