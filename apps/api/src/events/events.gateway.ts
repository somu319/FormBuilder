import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class EventsGateway {
  @WebSocketServer()
  server!: Server;

  notifySubmission(formId: string, payload: unknown) {
    this.server.emit('form.submitted', { formId, payload });
  }

  @SubscribeMessage('ping')
  ping(@MessageBody() body: unknown) {
    return { event: 'pong', data: body };
  }
}
