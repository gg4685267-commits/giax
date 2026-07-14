import prisma from '@/lib/prisma';

/**
 * Base service providing common database abstractions.
 */
export class BaseService<T> {
  protected modelName: string;

  constructor(modelName: string) {
    this.modelName = modelName;
  }

  protected get model(): any {
    return (prisma as any)[this.modelName];
  }

  async findUnique(args: any): Promise<T | null> {
    return this.model.findUnique(args);
  }

  async findMany(args: any): Promise<T[]> {
    return this.model.findMany(args);
  }

  async create(args: any): Promise<T> {
    return this.model.create(args);
  }

  async update(args: any): Promise<T> {
    return this.model.update(args);
  }

  async delete(args: any): Promise<T> {
    return this.model.delete(args);
  }
}
