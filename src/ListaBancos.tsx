import React from 'react';
import {bancos} from './clases/bancos'; 

interface Banco {
  id: number;
  name: string;
  country: string;
}

const ListaBancos = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista de Bancos Internacionales</h1>
      <ul>
        {bancos.map((banco: Banco) => (
          <li key={banco.id} style={{ marginBottom: '10px' }}>
            <strong>{banco.name}</strong> - <span>{banco.country}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaBancos;