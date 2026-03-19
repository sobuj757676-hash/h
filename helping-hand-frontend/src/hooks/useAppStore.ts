import { useAppContext } from '../context/AppContext';

export const useAppStore = () => {
  return useAppContext();
};