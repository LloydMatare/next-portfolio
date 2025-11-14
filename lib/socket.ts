import { Server as NetServer } from 'http'
import { Server as SocketServer } from 'socket.io'
import { NextApiResponse } from 'next'

export const config = {
  api: {
    bodyParser: false,
  },
}

export class SocketHandler {
  public static io: SocketServer

  public static init(server: NetServer) {
    this.io = new SocketServer(server, {
      path: '/api/socket',
      addTrailingSlash: false,
      cors: { origin: "*" }
    })

    this.io.on('connection', (socket) => {
      console.log('Client connected:', socket.id)

      socket.on('join-admin', () => {
        socket.join('admin-room')
      })

      socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id)
      })
    })

    return this.io
  }

  public static emitNewMessage(message: any) {
    if (this.io) {
      this.io.to('admin-room').emit('new-message', message)
    }
  }

  public static emitNotification(data: any) {
    if (this.io) {
      this.io.to('admin-room').emit('notification', data)
    }
  }
}