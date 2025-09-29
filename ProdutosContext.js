import React, { createContext, useState } from 'react';

export const ProdutosContext = createContext();

export const ProdutosProvider = ({ children }) => {
  const [produtos, setProdutos] = useState([]);

  const addProduto = (produto) => {
    setProdutos(prev => [...prev, { ...produto, id: prev.length + 1 }]);
  };

  return (
    <ProdutosContext.Provider value={{ produtos, addProduto }}>
      {children}
    </ProdutosContext.Provider>
  );
};
