const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": 1,
  "alarmGlow": true,
  "cardRadius": "12px"
}/*EDITMODE-END*/;

function App() {
  const vehicles = [
    {
      id: 'MX-4827',
      status: 'En ruta',
      color: '#2563EB',
      icon: '↗',
      operator: 'LR',
      alerts: ['temp'],
      vars: [
        ['Velocidad', '72 km/h', 'normal'],
        ['Motor', '1,850 rpm', 'normal'],
        ['Temperatura', '96 °C', 'warning'],
        ['Combustible', '61%', 'normal'],
        ['Última señal', 'hace 18 s', 'normal'],
      ],
    },
    {
      id: 'MX-1193',
      status: 'Alarma crítica',
      color: '#EF4444',
      icon: '!',
      operator: 'AG',
      alerts: ['bell', 'oil'],
      vars: [
        ['Velocidad', '0 km/h', 'normal'],
        ['Presión aceite', '18 psi', 'danger'],
        ['Batería', '11.7 V', 'warning'],
        ['Geocerca', 'Patio norte', 'normal'],
      ],
    },
    {
      id: 'MX-6408',
      status: 'Disponible',
      color: '#22C55E',
      icon: '✓',
      operator: 'NP',
      alerts: [],
      vars: [
        ['Ubicación', 'Base Monterrey', 'normal'],
        ['Odómetro', '148,320 km', 'normal'],
        ['Batería', '12.6 V', 'normal'],
        ['Mantenimiento', 'en 420 km', 'normal'],
      ],
    },
    {
      id: 'MX-7712',
      status: 'Sin conexión',
      color: '#64748B',
      icon: '○',
      operator: null,
      offline: true,
      alerts: ['bell'],
      vars: [
        ['Última señal', 'hace 41 min', 'danger'],
        ['Ubicación', 'Carretera 57', 'normal'],
        ['Motor', 'sin lectura', 'normal'],
      ],
    },
  ];

  const rows = [
    ['MX-4827', 'En ruta', '72 km/h', '96 °C', 'Laura R.', '18 s'],
    ['MX-1193', 'Alarma crítica', '0 km/h', '18 psi', 'Ana G.', '7 s'],
    ['MX-6408', 'Disponible', '0 km/h', '12.6 V', 'Nicolás P.', '22 s'],
  ];

  return (
    <main className="monitor-page" aria-labelledby="page-title">
      <style>{styles}</style>
      <section className="system-note" aria-label="Design system status">
        <span>DESIGN.md generado desde monitor-card-design-system.md</span>
        <strong>SmartFlow Monitor Cards</strong>
      </section>

      <header className="monitor-header">
        <div>
          <p className="eyebrow">Monitor en tiempo real</p>
          <h1 id="page-title">Vehicular Status Monitor</h1>
        </div>
        <div className="header-actions" aria-label="View controls">
          <div className="toggle" role="group" aria-label="Cambiar vista">
            <button className="active" type="button">▦ Cards</button>
            <button type="button">☷ Table</button>
          </div>
          <label className="search">
            <span>Buscar</span>
            <input aria-label="Buscar vehículo" defaultValue="MX-" />
          </label>
          <button className="report" type="button">Reportes</button>
        </div>
      </header>

      <nav className="summary-strip" aria-label="Categorías de estado">
        <button className="summary-tab active" type="button"><strong>18</strong><span>Todos</span></button>
        <button className="summary-tab" type="button"><strong>9</strong><span>En ruta</span></button>
        <button className="summary-tab glow" type="button"><strong>3</strong><span>Alarmas</span></button>
        <button className="summary-tab" type="button"><strong>4</strong><span>Disponibles</span></button>
        <button className="summary-tab" type="button"><strong>2</strong><span>Sin conexión</span></button>
      </nav>

      <section className="content-grid" aria-label="Monitor card examples">
        <div className="card-grid">
          {vehicles.map((vehicle) => <MonitorCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
        <aside className="spec-panel" aria-label="Component tokens">
          <h2>Tokens aplicados</h2>
          <Token name="--vsm-bg" value="#F0F4F8" />
          <Token name="--vsm-card-radius" value="12px" />
          <Token name="--vsm-shadow-sm" value="0 1px 3px rgba(0,0,0,.08)" />
          <Token name="--vsm-transition" value="0.25s ease" />
          <div className="popover-demo">
            <div className="popover-title">Popover 360px</div>
            <p>Detalle de entidad con entrada `translateY(8px)` y cierre por scroll.</p>
          </div>
        </aside>
      </section>

      <section className="table-container" aria-label="Table view demonstration">
        <div className="table-head">
          <h2>Table fallback</h2>
          <span>DevExtreme DataGrid · exportación Excel · CustomStore.push()</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Unidad</th><th>Status</th><th>Velocidad</th><th>Variable crítica</th><th>Operador</th><th>Última señal</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>{row.map((cell, i) => <td key={cell + i}>{i === 1 ? <span className="badge">{cell}</span> : cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function MonitorCard({ vehicle }) {
  return (
    <article className="vehicle-card" style={{ '--status': vehicle.color }}>
      <button className="card-header" type="button" aria-label={`Abrir detalle de ${vehicle.id}`}>
        <span>
          <strong>{vehicle.id}</strong>
          <small>{vehicle.status}</small>
        </span>
        <em aria-hidden="true">{vehicle.icon}</em>
      </button>
      <div className="card-body">
        {vehicle.vars.map(([label, value, level]) => (
          <button className={`var-row ${level}`} type="button" key={label}>
            <span>{label}</span><strong>{value}</strong>
          </button>
        ))}
      </div>
      <footer className="card-footer">
        <span className="alert-icons" aria-label={`${vehicle.alerts.length} alertas`}>
          {vehicle.alerts.length ? vehicle.alerts.map((alert) => <i key={alert}>{alert === 'bell' ? '🔔' : alert === 'oil' ? '◈' : '▲'}</i>) : <small>Sin alertas</small>}
        </span>
        {vehicle.operator ? <span className="avatar" aria-label={`Operador ${vehicle.operator}`}>{vehicle.operator}</span> : null}
      </footer>
      {vehicle.offline ? <div className="offline"><strong>Sin conexión</strong><span>Se conservan encabezado e identidad visibles</span></div> : null}
    </article>
  );
}

function Token({ name, value }) {
  return <div className="token"><code>{name}</code><span>{value}</span></div>;
}

const styles = `
  :root {
    --vsm-bg: #f0f4f8;
    --vsm-card-radius: var(--ocd-tweak-card-radius, 12px);
    --vsm-shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.08);
    --vsm-shadow-md: 0 4px 12px rgba(15, 23, 42, 0.1);
    --vsm-shadow-lg: 0 8px 24px rgba(15, 23, 42, 0.12);
    --vsm-transition: 0.25s ease;
    --vsm-text-primary: #1e293b;
    --vsm-text-secondary: #64748b;
    --vsm-border: #e2e8f0;
    --vsm-surface: #ffffff;
    --vsm-muted-surface: #f8fafc;
    --density: var(--ocd-tweak-density, 1);
  }

  * { box-sizing: border-box; }
  body { margin: 0; background: var(--vsm-bg); color: var(--vsm-text-primary); font-family: Aptos, "Segoe UI", sans-serif; }
  button, input { font: inherit; }
  button:focus-visible, input:focus-visible { outline: 3px solid rgba(37, 99, 235, .32); outline-offset: 2px; }

  .monitor-page {
    min-height: 100vh;
    padding: calc(16px * var(--density)) clamp(14px, 2vw, 28px);
    background:
      radial-gradient(circle at 10% 0%, rgba(37, 99, 235, .10), transparent 30%),
      linear-gradient(135deg, #f0f4f8, #eef6fb 48%, #f7fafc);
  }

  .system-note {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
    padding: 9px 12px;
    margin-bottom: 14px;
    border: 1px solid rgba(148, 163, 184, .35);
    border-radius: 10px;
    background: rgba(255,255,255,.66);
    color: var(--vsm-text-secondary);
    font-size: 12px;
  }
  .system-note strong { color: var(--vsm-text-primary); }

  .monitor-header {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 18px;
    margin-bottom: 14px;
  }
  .eyebrow { margin: 0 0 4px; color: #2563eb; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; }
  h1 { margin: 0; font-size: clamp(24px, 3vw, 36px); line-height: 1.05; letter-spacing: -.03em; }
  .header-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: end; }
  .toggle { display: inline-flex; padding: 3px; border: 1px solid var(--vsm-border); border-radius: 10px; background: var(--vsm-surface); box-shadow: var(--vsm-shadow-sm); }
  .toggle button, .report { border: 0; border-radius: 8px; padding: 9px 12px; background: transparent; color: var(--vsm-text-secondary); cursor: pointer; }
  .toggle .active { background: #e8f0ff; color: #1d4ed8; font-weight: 700; }
  .report { background: #1e293b; color: white; box-shadow: var(--vsm-shadow-sm); }
  .search { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 10px; background: var(--vsm-surface); border: 1px solid var(--vsm-border); color: var(--vsm-text-secondary); font-size: 12px; }
  .search input { width: 92px; border: 0; color: var(--vsm-text-primary); background: transparent; }

  .summary-strip { display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 12px; }
  .summary-tab { min-width: 116px; display: flex; justify-content: space-between; align-items: center; gap: 10px; border: 1px solid var(--vsm-border); background: rgba(255,255,255,.82); border-radius: 12px; padding: 10px 12px; cursor: pointer; color: var(--vsm-text-secondary); box-shadow: var(--vsm-shadow-sm); }
  .summary-tab strong { font-size: 18px; color: var(--vsm-text-primary); }
  .summary-tab.active { border-color: #93c5fd; background: #eff6ff; }
  .summary-tab.glow { border-color: #ef4444; animation: tabGlowRed 1.2s infinite alternate; }

  .content-grid { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 16px; align-items: start; }
  .card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
  .vehicle-card { position: relative; min-height: 220px; height: 100%; border-radius: var(--vsm-card-radius); box-shadow: var(--vsm-shadow-sm); background: var(--vsm-surface); display: flex; flex-direction: column; overflow: hidden; transition: transform var(--vsm-transition), box-shadow var(--vsm-transition); }
  .vehicle-card:hover { transform: translateY(-2px); box-shadow: var(--vsm-shadow-md); }
  .card-header { width: 100%; min-height: 58px; border: 0; padding: 9px 11px; color: white; background: linear-gradient(180deg, color-mix(in srgb, var(--status), #000 15%), color-mix(in srgb, var(--status), #fff 10%)); display: flex; justify-content: space-between; align-items: center; text-align: left; cursor: pointer; }
  .card-header strong, .card-header small { display: block; max-width: 150px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-shadow: 0 1px 1px rgba(0,0,0,.16); }
  .card-header small { opacity: .92; font-size: 11px; margin-top: 2px; font-weight: 700; }
  .card-header em { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 999px; background: rgba(255,255,255,.18); font-style: normal; font-weight: 800; }

  .card-body { flex: 1; padding: 4px 10px; background: white; overflow-y: auto; max-height: 180px; }
  .card-body::-webkit-scrollbar { width: 4px; }
  .card-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
  .var-row { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 4px 3px; min-height: 24px; border: 0; border-bottom: 1px solid #f8fafc; border-left: 3px solid transparent; border-radius: 4px; background: transparent; color: var(--vsm-text-secondary); font-size: 11px; cursor: pointer; transition: background var(--vsm-transition); }
  .var-row:hover { background: #f1f5f9; }
  .var-row strong { color: var(--vsm-text-primary); font-size: 11px; }
  .var-row.danger { border-left-color: #ef4444; }
  .var-row.warning { border-left-color: #eab308; }
  .var-row.normal.active { border-left-color: #22c55e; }

  .card-footer { min-height: 30px; margin-top: auto; padding: 4px 10px 6px; background: #f8fafc; border-top: 1px solid var(--vsm-border); display: flex; align-items: center; justify-content: space-between; gap: 4px; }
  .alert-icons { display: flex; gap: 6px; align-items: center; color: #ef4444; }
  .alert-icons small { color: var(--vsm-text-secondary); font-size: 11px; }
  .avatar { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 999px; background: #e2e8f0; color: #334155; font-weight: 800; font-size: 10px; }
  .offline { position: absolute; left: 0; right: 0; bottom: 0; height: calc(100% - 58px); background: rgba(241,245,249,.88); backdrop-filter: blur(2px); z-index: 5; border-radius: 0 0 var(--vsm-card-radius) var(--vsm-card-radius); display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 16px; color: #475569; }
  .offline strong { color: var(--vsm-text-primary); }
  .offline span { margin-top: 4px; font-size: 12px; max-width: 190px; }

  .spec-panel, .table-container { background: rgba(255,255,255,.86); border-radius: var(--vsm-card-radius); box-shadow: var(--vsm-shadow-sm); border: 1px solid rgba(226,232,240,.9); }
  .spec-panel { padding: 14px; }
  .spec-panel h2, .table-head h2 { margin: 0; font-size: 16px; }
  .token { display: grid; gap: 4px; padding: 10px 0; border-bottom: 1px solid #f1f5f9; }
  .token code { color: #1d4ed8; font-size: 12px; }
  .token span { color: var(--vsm-text-secondary); font-size: 12px; word-break: break-word; }
  .popover-demo { margin-top: 14px; padding: 13px; border-radius: 12px; background: white; box-shadow: var(--vsm-shadow-lg); transform: translateY(0); }
  .popover-title { font-weight: 800; margin-bottom: 6px; }
  .popover-demo p { margin: 0; color: var(--vsm-text-secondary); font-size: 12px; line-height: 1.45; }

  .table-container { margin-top: 16px; overflow: hidden; }
  .table-head { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 14px; background: #f8fafc; border-bottom: 1px solid var(--vsm-border); }
  .table-head span { color: var(--vsm-text-secondary); font-size: 12px; }
  .table-scroll { overflow-x: auto; }
  table { width: 100%; min-width: 720px; border-collapse: collapse; background: white; }
  th, td { padding: 11px 14px; border-bottom: 1px solid #f1f5f9; text-align: left; font-size: 12px; }
  th { background: #f8fafc; color: #475569; font-weight: 700; }
  .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; background: #e8f0ff; color: #1d4ed8; font-size: 11px; font-weight: 700; }

  @keyframes tabGlowRed { from { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); } to { box-shadow: 0 0 12px 2px rgba(239, 68, 68, 0.4); } }

  @media (max-width: 900px) { .content-grid { grid-template-columns: 1fr; } .spec-panel { order: -1; } }
  @media (max-width: 640px) { .monitor-header, .table-head, .system-note { align-items: stretch; flex-direction: column; } .header-actions { justify-content: start; } .search { width: 100%; } .search input { flex: 1; } .summary-tab { min-width: 104px; } }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } .vehicle-card:hover { transform: none; } }
`;

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
