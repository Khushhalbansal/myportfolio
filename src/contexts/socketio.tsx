"use client";
import React, {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";
import { useToast } from "@/components/ui/use-toast";
import { generateAvatar } from "@/lib/avatar";

export type User = {
  id: string;
  socketId: string;
  name: string;
  avatar: string;
  color: string;
  isOnline: string;
  posX: number;
  posY: number;
  location: string;
  flag: string;
  lastSeen: string;
  createdAt: string;
};

export type Message = {
  id: string;
  sessionId: string;
  flag: string;
  country: string;
  username: string;
  avatar: string;
  color?: string;
  content: string;
  createdAt: string | Date;
};

type SocketContextType = {
  socket: Socket | null;
  users: User[];
  setUsers: Dispatch<SetStateAction<User[]>>;
  msgs: Message[];
  isCurrentUser: boolean;
  currentSessionId: string;
  sendChatMessage: (content: string) => Promise<void>;
  updateLocalProfile: (data: {
    name: string;
    avatar: string;
    color?: string;
  }) => void;
};

const INITIAL_STATE: SocketContextType = {
  socket: null,
  users: [],
  setUsers: () => {},
  msgs: [],
  isCurrentUser: false,
  currentSessionId: "",
  sendChatMessage: async () => {},
  updateLocalProfile: () => {},
};

export const SocketContext = createContext<SocketContextType>(INITIAL_STATE);

const SESSION_ID_KEY = "portfolio-site-session-id";

function getOrCreateLocalIdentity() {
  let sessionId = localStorage.getItem(SESSION_ID_KEY);
  if (!sessionId) {
    sessionId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `visitor-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(SESSION_ID_KEY, sessionId);
  }

  let name = localStorage.getItem("username");
  if (!name) {
    name = `Guest ${sessionId.slice(0, 4).toUpperCase()}`;
    localStorage.setItem("username", name);
  }

  let avatar = localStorage.getItem("avatar");
  if (!avatar) {
    avatar = generateAvatar();
    localStorage.setItem("avatar", avatar);
  }

  let color = localStorage.getItem("color") || "#60a5fa";
  localStorage.setItem("color", color);

  return { sessionId, name, avatar, color };
}

const SocketContextProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState("");
  const { toast } = useToast();

  const fetchHttpMessages = useCallback(async () => {
    try {
      const res = await fetch("/api/chat", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { messages?: Message[] };
      if (Array.isArray(data.messages)) {
        setMsgs(data.messages);
      }
    } catch {
      // Ignore transient network polling errors
    }
  }, []);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_WS_URL) {
      const { sessionId, name, avatar, color } = getOrCreateLocalIdentity();
      setCurrentSessionId(sessionId);
      setUsers([
        {
          id: sessionId,
          socketId: sessionId,
          name,
          avatar,
          color,
          isOnline: "true",
          posX: 0,
          posY: 0,
          location: "Online",
          flag: "🌐",
          lastSeen: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        },
      ]);

      fetchHttpMessages();
      const interval = setInterval(() => {
        if (!document.hidden) {
          fetchHttpMessages();
        }
      }, 5000);
      return () => clearInterval(interval);
    }

    const s = io(process.env.NEXT_PUBLIC_WS_URL!, {
      auth: {
        sessionId: localStorage.getItem(SESSION_ID_KEY),
      },
    });
    setSocket(s);
    s.on("connect", () => {});
    s.on("msgs-receive-init", (incoming) => {
      setMsgs(incoming);
    });
    s.on("session", ({ sessionId }) => {
      localStorage.setItem(SESSION_ID_KEY, sessionId);
      setCurrentSessionId(sessionId);
    });
    s.on("msg-receive", (incoming) => {
      setMsgs((p) => [...p, incoming]);
    });
    s.on("warning", (data: { message: string }) => {
      toast({
        variant: "destructive",
        title: "System Warning",
        description: data.message,
      });
    });
    s.on("msg-delete", (data: { id: number }) => {
      setMsgs((prev) => prev.filter((m) => Number(m.id) !== data.id));
    });
    return () => {
      s.disconnect();
    };
  }, [fetchHttpMessages, toast]);

  const sendChatMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      if (socket?.connected) {
        socket.emit("msg-send", { content: trimmed });
        return;
      }

      const localUser =
        users.find((u) => u.id === currentSessionId) ||
        (() => {
          const id = getOrCreateLocalIdentity();
          return {
            id: id.sessionId,
            name: id.name,
            avatar: id.avatar,
            color: id.color,
          };
        })();

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: localUser.id,
            username: localUser.name,
            avatar: localUser.avatar,
            color: localUser.color,
            content: trimmed,
          }),
        });
        const data = (await res.json()) as {
          message?: Message;
          error?: string;
        };
        if (!res.ok || !data.message) {
          throw new Error(data.error || "Unable to send message");
        }
        setMsgs((prev) => [...prev, data.message!]);
      } catch (err) {
        toast({
          variant: "destructive",
          title: "Chat Error",
          description:
            err instanceof Error ? err.message : "Failed to send message.",
        });
      }
    },
    [socket, users, currentSessionId, toast]
  );

  const updateLocalProfile = useCallback(
    ({
      name,
      avatar,
      color,
    }: {
      name: string;
      avatar: string;
      color?: string;
    }) => {
      localStorage.setItem("username", name);
      localStorage.setItem("avatar", avatar);
      if (color) localStorage.setItem("color", color);

      if (socket?.connected) {
        socket.emit("update-user", { username: name, avatar, color });
      }

      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentSessionId || u.socketId === socket?.id
            ? { ...u, name, avatar, color: color || u.color }
            : u
        )
      );
    },
    [socket, currentSessionId]
  );

  return (
    <SocketContext.Provider
      value={{
        socket,
        users,
        setUsers,
        msgs,
        isCurrentUser: Boolean(currentSessionId),
        currentSessionId,
        sendChatMessage,
        updateLocalProfile,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export default SocketContextProvider;
