import { useEffect, useRef } from 'react'
import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:3000'

let socketInstance = null

export function getSocket() {
  if (!socketInstance) {
    socketInstance = io(SOCKET_URL, {
      autoConnect: false,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    })
  }
  return socketInstance
}

/**
 * useSocket – returns connected socket instance.
 * Automatically connects on mount and disconnects on unmount
 * only when `autoDisconnect` is true.
 */
export function useSocket(autoDisconnect = false) {
  const socket = getSocket()
  const socketRef = useRef(socket)

  useEffect(() => {
    const s = socketRef.current
    if (!s.connected) s.connect()

    return () => {
      if (autoDisconnect && s.connected) s.disconnect()
    }
  }, [autoDisconnect])

  return socketRef.current
}

export default useSocket
