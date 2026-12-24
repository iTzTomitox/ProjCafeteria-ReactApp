import { useEffect } from 'react';

export const useTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Café Don Ramón` : 'Café Don Ramón';
  }, [title]);
};
