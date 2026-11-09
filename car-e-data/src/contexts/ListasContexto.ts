import { createContext } from 'react';
import type { ListasContextoValor } from '../types/lista';

export const ListasContexto = createContext<ListasContextoValor | undefined>(undefined);
