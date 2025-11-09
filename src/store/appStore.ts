import { create } from 'zustand';
import { chatService } from '@/lib/chat';
import type { SessionInfo, Message, ChatState } from '../../worker/types';
interface AppState {
  sessions: SessionInfo[];
  activeSessionId: string | null;
  messages: Message[];
  streamingMessage: string;
  isProcessing: boolean;
  isSidebarOpen: boolean;
  isMobile: boolean;
  isCanvasOpen: boolean;
}
interface AppActions {
  init: () => Promise<void>;
  fetchSessions: () => Promise<void>;
  createSession: (firstMessage?: string) => Promise<void>;
  switchSession: (sessionId: string) => Promise<void>;
  deleteSession: (sessionId: string) => Promise<void>;
  sendMessage: (message: string) => Promise<void>;
  setSidebarOpen: (isOpen: boolean) => void;
  setCanvasOpen: (isOpen: boolean) => void;
  setIsMobile: (isMobile: boolean) => void;
}
export const useAppStore = create<AppState & AppActions>((set, get) => ({
  sessions: [],
  activeSessionId: null,
  messages: [],
  streamingMessage: '',
  isProcessing: false,
  isSidebarOpen: false,
  isCanvasOpen: false,
  isMobile: false,
  setIsMobile: (isMobile) => set({ isMobile }),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  setCanvasOpen: (isOpen) => set({ isCanvasOpen: isOpen }),
  init: async () => {
    await get().fetchSessions();
    const currentSessionId = chatService.getSessionId();
    const sessions = get().sessions;
    if (sessions.some(s => s.id === currentSessionId)) {
      set({ activeSessionId: currentSessionId });
      const res = await chatService.getMessages();
      if (res.success && res.data) {
        set({ messages: res.data.messages, isProcessing: res.data.isProcessing });
      }
    } else if (sessions.length > 0) {
      await get().switchSession(sessions[0].id);
    } else {
      await get().createSession();
    }
  },
  fetchSessions: async () => {
    const res = await chatService.listSessions();
    if (res.success && res.data) {
      set({ sessions: res.data });
    }
  },
  createSession: async (firstMessage?: string) => {
    const newSessionId = crypto.randomUUID();
    const res = await chatService.createSession(undefined, newSessionId, firstMessage);
    if (res.success && res.data) {
      chatService.switchSession(res.data.sessionId);
      set({
        activeSessionId: res.data.sessionId,
        messages: [],
        streamingMessage: '',
        isProcessing: false,
      });
      await get().fetchSessions();
    }
  },
  switchSession: async (sessionId: string) => {
    if (get().activeSessionId === sessionId) return;
    chatService.switchSession(sessionId);
    set({
      activeSessionId: sessionId,
      messages: [],
      streamingMessage: '',
      isProcessing: true,
    });
    const res = await chatService.getMessages();
    if (res.success && res.data) {
      set({ messages: res.data.messages, isProcessing: res.data.isProcessing });
    } else {
      set({ isProcessing: false });
    }
  },
  deleteSession: async (sessionId: string) => {
    const res = await chatService.deleteSession(sessionId);
    if (res.success) {
      const remainingSessions = get().sessions.filter(s => s.id !== sessionId);
      set({ sessions: remainingSessions });
      if (get().activeSessionId === sessionId) {
        if (remainingSessions.length > 0) {
          await get().switchSession(remainingSessions[0].id);
        } else {
          await get().createSession();
        }
      }
    }
  },
  sendMessage: async (message: string) => {
    if (get().isProcessing || !message.trim()) return;
    const activeSessionId = get().activeSessionId;
    if (!activeSessionId) return;
    const isNewSession = get().messages.length === 0;
    if (isNewSession) {
        // This is a new chat, let's update the session title on the backend
        const res = await chatService.createSession(undefined, activeSessionId, message);
        if (res.success && res.data) {
            // The session is now "saved", refresh the list to get the new title
            await get().fetchSessions();
        }
    }
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: message,
      timestamp: Date.now(),
    };
    set(state => ({
      messages: [...state.messages, userMessage],
      isProcessing: true,
      streamingMessage: '',
    }));
    await chatService.sendMessage(message, undefined, (chunk) => {
      set(state => ({ streamingMessage: state.streamingMessage + chunk }));
    });
    const res = await chatService.getMessages();
    if (res.success && res.data) {
      set({ messages: res.data.messages, isProcessing: false, streamingMessage: '' });
    } else {
      // Handle error case
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: "Sorry, I couldn't process your request. Please try again.",
        timestamp: Date.now(),
      };
      set(state => ({
        messages: [...state.messages, errorMessage],
        isProcessing: false,
        streamingMessage: '',
      }));
    }
  },
}));