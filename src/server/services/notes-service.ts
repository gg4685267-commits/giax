import { BaseService } from './base-service';
import type { Note } from '@prisma/client';

export class NotesService extends BaseService<Note> {
  constructor() {
    super('note');
  }

  async getUserNotes(userId: string): Promise<Note[]> {
    return this.findMany({
      where: { userId, deletedAt: null },
      orderBy: { updatedAt: 'desc' },
    });
  }
}

export const notesService = new NotesService();
