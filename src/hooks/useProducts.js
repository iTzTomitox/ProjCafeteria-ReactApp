import { useCallback, useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../service/firebase';

// El catálogo se pide una sola vez y lo comparten la lista, el detalle y la guía.
let request = null;

const fetchProducts = () => {
  if (!request) {
    request = getDocs(collection(db, 'productos'))
      .then((res) => {
        // Sin conexión Firestore no falla: devuelve una lista vacía desde su caché.
        if (res.empty && res.metadata.fromCache) throw new Error('Sin conexión con el catálogo');
        return res.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      })
      .catch((error) => {
        request = null;
        throw error;
      });
  }
  return request;
};

const INITIAL = { products: [], status: 'loading' };

export const useProducts = () => {
  const [state, setState] = useState(INITIAL);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((products) => active && setState({ products, status: 'ready' }))
      .catch((error) => {
        console.error(error);
        if (active) setState({ products: [], status: 'error' });
      });
    return () => { active = false; };
  }, [attempt]);

  const retry = useCallback(() => {
    setState(INITIAL);
    setAttempt((n) => n + 1);
  }, []);

  return { ...state, retry };
};
