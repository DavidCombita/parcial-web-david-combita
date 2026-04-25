export interface RepositorioDto {
  id: number;
  name: string;
  description: string;
  language: string;
  stars: number;
  createdAt: string;
  ownerId: number;
}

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

  static fromDto(dto: RepositorioDto): Repositorio {
    return new Repositorio(
      dto.id,
      dto.name,
      dto.description,
      dto.language,
      dto.stars,
      new Date(`${dto.createdAt}T12:00:00`),
      dto.ownerId,
    );
  }
}
