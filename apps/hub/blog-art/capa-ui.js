// A mesma tela das ilustrações do post, parametrizada pela marca. Usada pelas capas.
window.BRANDS = {
  a: { b100: '#cadaff', b300: '#4f83fb', b500: '#3b45f2', b700: '#0d1874', on: '#ffffff', name: 'Produto A' },
  b: { b100: '#CDEFEA', b300: '#4FD1C0', b500: '#00796B', b700: '#004D44', on: '#ffffff', name: 'Produto B' },
  c: { b100: '#FCE4EC', b300: '#F48FB1', b500: '#C2185B', b700: '#880E4F', on: '#ffffff', name: 'Produto C' },
};
window.uiCard = (brand, { dark = false, scale = 1 } = {}) => {
  const B = window.BRANDS[brand];
  const bg = dark ? '#111119' : '#ffffff', text = dark ? '#F4F4F8' : '#111119', muted = dark ? '#C9C9D3' : '#3E3E48';
  const border = dark ? '#3A3A48' : '#DCDCE4', brandText = dark ? B.b300 : B.b500, subtle = dark ? B.b700 : B.b100;
  const okBg = dark ? '#0c4d33' : '#c1fae6', okDot = dark ? '#6cf4c3' : '#0c784b';
  const s = (v) => `${v * scale}px`;
  return `<div style="width:${s(560)};background:${bg};color:${text};border:${dark ? `1px solid ${border}` : 'none'};border-radius:${s(28)};padding:${s(34)};font-family:Figtree,sans-serif;display:grid;gap:${s(22)}">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:${s(30)};font-weight:800">Notificações</b><span style="font-size:${s(20)};font-weight:700;color:${brandText}">Editar</span></div>
    <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:${s(21)};color:${muted}">Avisos por e-mail</span>
      <span style="width:${s(64)};height:${s(36)};border-radius:${s(18)};background:${B.b500};position:relative"><i style="position:absolute;right:${s(5)};top:${s(5)};width:${s(26)};height:${s(26)};border-radius:50%;background:${B.on}"></i></span></div>
    <div style="display:flex;gap:${s(10)}"><span style="font-size:${s(18)};font-weight:600;padding:${s(9)} ${s(18)};border-radius:999px;background:${subtle};color:${text}">Todos</span><span style="font-size:${s(18)};font-weight:600;padding:${s(8)} ${s(17)};border-radius:999px;border:1px solid ${border}">Só os meus</span></div>
    <div style="display:flex;align-items:center;gap:${s(12)};background:${okBg};border-radius:${s(14)};padding:${s(14)} ${s(18)};font-size:${s(18)};font-weight:600"><i style="width:${s(11)};height:${s(11)};border-radius:50%;background:${okDot}"></i>Preferências salvas</div>
    <div style="text-align:center;background:${B.b500};color:${B.on};font-size:${s(21)};font-weight:700;padding:${s(17)};border-radius:999px">Salvar</div>
  </div>`;
};
