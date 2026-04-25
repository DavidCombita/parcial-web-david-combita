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
