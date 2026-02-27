import './App.css';
import { useState } from 'react';

function App() {

  const [value, setValue] = useState('');

  // Agregar números y operadores con validación
  const agregarNumero = (valorIngresado) => {
    const operadores = ["+", "-", "*", "/"];

    const ultimoCaracter = value.slice(-1);

    // Si se presiona un operador
    if (operadores.includes(valorIngresado)) {

      // No permitir operador como primer carácter
      if (value === "") return;

      // Si el último también es operador → reemplazar
      if (operadores.includes(ultimoCaracter)) {
        setValue(value.slice(0, -1) + valorIngresado);
        return;
      }
    }

    // Evitar 03, 04, etc.
    if (value === "0" && !operadores.includes(valorIngresado) && valorIngresado !== ".") {
      setValue(valorIngresado);
      return;
    }

    // Agregar normalmente
    setValue(value + valorIngresado);
  };

  // Calcular resultado
  const handleEqual = () => {
    try {
      setValue(String(eval(value)));
    } catch {
      setValue("Error");
    }
  };

  // Borrar último carácter
  const handleDelete = () => {
    if (value.length > 0) {
      setValue(value.slice(0, -1));
    }
  };

  // Manejar punto decimal
  const handleDot = () => {
    const parts = value.split(/[\+\-\*\/]/);
    const lastNumber = parts[parts.length - 1];

    if (!lastNumber.includes(".")) {
      setValue(value + ".");
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <form>
          <div className="display">
            <input type='text' value={value} readOnly />
          </div>

          <div>
            <input type='button' value='AC' onClick={() => setValue('')} />
            <input type='button' value='DE' onClick={handleDelete} />
            <input type='button' value='.' onClick={handleDot} />
            <input type='button' value='/' onClick={() => agregarNumero('/')} />
          </div>

          <div>
            <input type='button' value='7' onClick={() => agregarNumero('7')} />
            <input type='button' value='8' onClick={() => agregarNumero('8')} />
            <input type='button' value='9' onClick={() => agregarNumero('9')} />
            <input type='button' value='*' onClick={() => agregarNumero('*')} />
          </div>

          <div>
            <input type='button' value='4' onClick={() => agregarNumero('4')} />
            <input type='button' value='5' onClick={() => agregarNumero('5')} />
            <input type='button' value='6' onClick={() => agregarNumero('6')} />
            <input type='button' value='+' onClick={() => agregarNumero('+')} />
          </div>

          <div>
            <input type='button' value='1' onClick={() => agregarNumero('1')} />
            <input type='button' value='2' onClick={() => agregarNumero('2')} />
            <input type='button' value='3' onClick={() => agregarNumero('3')} />
            <input type='button' value='-' onClick={() => agregarNumero('-')} />
          </div>

          <div>
            <input type='button' value='0' onClick={() => agregarNumero('0')} />
            <input type='button' value='=' className='equal' onClick={handleEqual} />
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;