import { Avatar, Button, Checkbox, Chips, Switch, TextField } from '@giro-ds/react';

/**
 * Vitrine estática com componentes reais do Giro (renderizados no build, sem
 * hidratação). Fica dentro de um card do bento como ilustração: acompanha o
 * tema escuro e a marca porque usa os próprios componentes.
 */
export default function ComponentShowcase() {
  return (
    <div className="showcase">
      <div className="showcase__row">
        <Avatar size="sm" text="GD" />
        <div className="showcase__lines">
          <strong>Reprocessar movimentos</strong>
          <span>Loja Centro · há 2 min</span>
        </div>
        <Chips variant="success">Processado</Chips>
      </div>
      <TextField label="Nome da loja" value="Loja Centro" onChange={() => {}} />
      <div className="showcase__row">
        <Checkbox label="Enviar para revisão" defaultChecked />
        <Switch defaultChecked />
      </div>
      <div className="showcase__row showcase__row--end">
        <Chips variant="brand">Novo</Chips>
        <Chips variant="alert">2 pendências</Chips>
        <span className="showcase__spacer" />
        <Button variant="outlined" size="sm">
          Cancelar
        </Button>
        <Button size="sm">Salvar</Button>
      </div>
    </div>
  );
}
