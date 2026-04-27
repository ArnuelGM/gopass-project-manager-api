export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in-progress',
  DONE = 'done',
  ON_HOLD = 'on-hold',
  BLOCKED = 'blocked',
}

export class Task {
  constructor(
    public readonly id: string,
    public readonly projectId: string,
    public title: string,
    public description: string | null,
    public status: TaskStatus,
    public createdAt: Date,
    public finishDate: Date | null,
    public finishedAt: Date | null,
  ) {}

  public static create(
    projectId: string, 
    title: string, 
    description?: string, 
    finishDate?: Date
  ): Task {
    return new Task(
      crypto.randomUUID(),
      projectId,
      title,
      description || null,
      TaskStatus.TODO,
      new Date(),
      finishDate || null,
      null,
    );
  }

  public update(data: Partial<Omit<Task, 'id' | 'projectId' | 'createdAt'>>): void {
    if (data.title !== undefined) this.title = data.title;
    if (data.description !== undefined) this.description = data.description;
    if (data.finishDate !== undefined) this.finishDate = data.finishDate;
    
    if (data.status !== undefined) {
      this.status = data.status;
      this.finishedAt = (data.status === TaskStatus.DONE) ? new Date() : null;
    }
  }
}