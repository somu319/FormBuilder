'use client';

import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export function SocketStatus() {
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL ?? 'http://localhost:3001', {
      autoConnect: true,
      transports: ['websocket'],
    });

    socket.on('connect', () => setStatus('connected'));
    socket.on('disconnect', () => setStatus('disconnected'));

    return () => {
      socket.close();
    };
  }, []);

  return <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">Realtime: {status}</span>;
}
