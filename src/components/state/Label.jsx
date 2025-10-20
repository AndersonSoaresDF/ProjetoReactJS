import React, {useState} from 'react';

export default function Label({ texto }) {
  // hook - cria um estado inicializado com a prop "texto"
  const [valor, setValor] = useState(texto);
  //===============================================
  return (
    <>
      {valor}
    </>
  );
}