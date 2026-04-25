export class Repositorio {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string,
    public readonly language: string,
    public readonly stars: number,
    public readonly createdAt: Date,
    public readonly ownerId: number,
  ) {}
}
