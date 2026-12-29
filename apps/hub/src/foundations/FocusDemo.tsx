import { Button, Checkbox, TextField } from '@giro-ds/react';
import { useState } from 'react';

/** Componentes reais do Giro para testar a navegação por teclado e o foco visível. */
export default function FocusDemo() {
  const [name, setName] = useState('');
  return (
    <div className="focus-demo">
      <p className="focus-demo__hint">
        Clique antes do primeiro campo e use <kbd className="key">Tab</kbd> e <kbd className="key">Shift</kbd> +{' '}
        <kbd className="key">Tab</kbd>. O foco aparece em cada elemento.
      </p>
      <div className="focus-demo__stage">
        <TextField label="Nome do projeto" placeholder="Ex.: Projeto Aurora" value={name} onChange={setName} />
        <Checkbox label="Enviar para revisão" />
        <div className="focus-demo__actions">
          <Button variant="outlined">Cancelar</Button>
          <Button>Salvar</Button>
        </div>
      </div>
    </div>
  );
}
