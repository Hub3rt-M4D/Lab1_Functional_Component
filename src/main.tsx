import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
import './clases/strings.ts'
import './clases/array.ts'
import './clases/objetos.ts'
import './clases/funciones.ts'
import { Hola } from './Hola.tsx'
import {Componente} from './Comp'
import ListaBancos from './ListaBancos.tsx'
 
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Hola ></Hola>
    <Componente></Componente>
    <ListaBancos></ListaBancos>
  </StrictMode>,
)
