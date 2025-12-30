//AuthContext
export interface AuthContextProps {
  isAuthenticated: boolean;
  setAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  userId: string | null;
  setUserId: React.Dispatch<React.SetStateAction<string | null>>;
}

export interface IAuthContextProps {
  children: React.ReactNode
}

// User
export interface Foto {
  id: number;
  nome: string;
  originalname: string;
  tipo: string;
  tamanho: number;
  local: string;
  url: string;
  data_criacao: string;
  data_atualizacao: string;
}

export interface User {
  id: number;
  nome: string;
  sobrenome: string;
  email: string;
  bloqueado: boolean;
  senha: string;
  data_criacao: string;
  data_atualizacao: string;
  foto?: Foto;
}
