import { UsuarioDto } from '../models/usuario.dto';
import { Usuario } from '../models/usuario';

export function mapUsuarioDto(dto: UsuarioDto): Usuario {
  return new Usuario(
    dto.id,
    dto.username,
    dto.name,
    dto.email,
    dto.avatarUrl,
    dto.role,
    dto.location,
    Array.isArray(dto.repoIds) ? [...dto.repoIds] : [],
  );
}
