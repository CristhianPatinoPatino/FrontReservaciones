export interface UsuarioSesion {
  idUsuario: number;
  username: string;
  email: string;
  habilitado: boolean;
  bloqueado: boolean;
  roles: string[];
}
