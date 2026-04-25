import { RepositorioDto } from '../models/repositorio.dto';
import { Repositorio } from '../models/repositorio';

export function mapRepositorioDto(dto: RepositorioDto): Repositorio {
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
