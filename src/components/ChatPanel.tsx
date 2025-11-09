import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/store/appStore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, User, Send, Loader2, Menu, Brush } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
export function ChatPanel() {
  const messages = useAppStore(s => s.messages);
  const streamingMessage = useAppStore(s => s.streamingMessage);
  const isProcessing = useAppStore(s => s.isProcessing);
  const sendMessage = useAppStore(s => s.sendMessage);
  const setSidebarOpen = useAppStore(s => s.setSidebarOpen);
  const setCanvasOpen = useAppStore(s => s.setCanvasOpen);
  const isMobile = useAppStore(s => s.isMobile);
  const [input, setInput] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages, streamingMessage]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };
  return (
    <div className="flex flex-col h-full">
      {isMobile && (
        <div className="p-4 flex justify-between items-center border-b">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <h2 className="font-display text-lg">Artisan AI</h2>
          <Button variant="ghost" size="icon" onClick={() => setCanvasOpen(true)}>
            <Brush className="h-5 w-5" />
          </Button>
        </div>
      )}
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-6 space-y-6">
          <AnimatePresence>
            {messages.map(msg => (
              <motion.div
                key={msg.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={cn('flex items-start gap-4', msg.role === 'user' ? 'justify-end' : 'justify-start')}
              >
                {msg.role === 'assistant' && (
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-6 h-6 text-primary" />
                  </div>
                )}
                <div
                  className={cn(
                    'max-w-md p-4 rounded-2xl shadow-soft',
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-card text-card-foreground rounded-bl-none'
                  )}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  {msg.imageUrl && (
                    <Badge variant="secondary" className="mt-3 inline-flex items-center gap-1.5">
                      <Brush className="h-3 w-3" />
                      Visual Generated
                    </Badge>
                  )}
                </div>
                {msg.role === 'user' && (
                  <div className="w-10 h-10 rounded-2xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-secondary-foreground" />
                  </div>
                )}
              </motion.div>
            ))}
            {(streamingMessage || (isProcessing && messages.length > 0 && !streamingMessage)) && (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-4 justify-start"
              >
                <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
                <div className="max-w-md p-4 rounded-2xl shadow-soft bg-card text-card-foreground rounded-bl-none">
                  {streamingMessage ? (
                    <p className="whitespace-pre-wrap">{streamingMessage}<span className="animate-pulse">▍</span></p>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-2 w-2 bg-primary rounded-full animate-bounce"></span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {messages.length === 0 && !isProcessing && (
            <div className="text-center py-16 text-muted-foreground animate-fade-in">
              <div className="inline-block p-4 bg-primary/10 rounded-2xl mb-4">
                <Brush className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-2xl font-display text-foreground">Welcome to your Design Studio!</h2>
              <p className="mt-2">Describe what you want to create. For example:</p>
              <p className="mt-1 font-medium text-primary">"Design a logo for a futuristic tech startup"</p>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-background">
        <form onSubmit={handleSubmit} className="relative">
          <Textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your design idea..."
            className="w-full p-4 pr-16 rounded-2xl resize-none min-h-[56px] shadow-soft"
            rows={1}
            disabled={isProcessing}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full w-10 h-10"
            disabled={isProcessing || !input.trim()}
          >
            {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </Button>
        </form>
      </div>
    </div>
  );
}