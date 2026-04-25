export interface UsuarioDto {
  id: number;
  username: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: string;
  location: string;
  repoIds: number[];
}

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrador',
  designer: 'Diseniador',
  developer: 'Desarrollador',
};

export class Usuario {
  constructor(
    public readonly id: number,
    public readonly username: string,
    public readonly name: string,
    public readonly email: string,
    public readonly avatarUrl: string,
    public readonly role: string,
    public readonly location: string,
    public readonly repoIds: number[],
  ) {}

  static fromDto(dto: UsuarioDto): Usuario {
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

  get initials(): string {
    return this.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  get repositoryCount(): number {
    return this.repoIds.length;
  }

  get roleLabel(): string {
    return ROLE_LABELS[this.role] ?? this.role;
  }
}
