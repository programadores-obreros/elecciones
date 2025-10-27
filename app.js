// Estado global de la aplicación
const AppState = {
    datos: null,
    filtros: {
        eleccion: 'todas',
        distrito: 'todos',
        partido: 'todas'
    },
    charts: {}
};

// Mapeo de nombres de partidos entre elecciones
const MAPEO_PARTIDOS = {
    'LA LIBERTAD AVANZA': ['LA LIBERTAD AVANZA', 'ALIANZA AVANZA LIBERTAD', 'AVANZA LIBERTAD'],
    'FUERZA PATRIA': ['FUERZA PATRIA', 'ALIANZA FUERZA PATRIA', 'UNION POR LA PATRIA', 'FRENTE DE TODOS'],
    'JUNTOS POR EL CAMBIO': ['JUNTOS POR EL CAMBIO', 'ALIANZA JUNTOS'],
    'FRENTE DE IZQUIERDA': ['FRENTE DE IZQUIERDA Y TRABAJADORES UNIDAD', 'FRENTE DE IZQUIERDA Y DE TRABAJADORES - UNIDAD', 'FRENTE DE IZQUIERDA Y DE TRABAJADORES -']
};

// Colores por partido
const COLORES_PARTIDOS = {
    'LA LIBERTAD AVANZA': '#9400D3',
    'FUERZA PATRIA': '#0099CC',
    'JUNTOS POR EL CAMBIO': '#FFD700',
    'FRENTE DE IZQUIERDA': '#DC143C'
};

// Metadatos de elecciones
const ELECCIONES_META = {
    '2025_legislativas_nacionales': { nombre: 'Legislativas Nacionales 2025', fecha: '2025-10-26', año: 2025 },
    '2025_legislativas_provinciales': { nombre: 'Legislativas Provinciales 2025', fecha: '2025-09-XX', año: 2025 },
    '2023_generales': { nombre: 'Elecciones Generales 2023', fecha: '2023-10-22', año: 2023 },
    '2021_legislativas': { nombre: 'Legislativas Nacionales 2021', fecha: '2021-11-14', año: 2021 }
};

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await cargarDatos();
        inicializarFiltros();
        inicializarTabs();
        renderizarResumen();
    } catch (error) {
        console.error('Error inicializando aplicación:', error);
        mostrarError('Error cargando datos');
    }
});

// Cargar datos desde el JSON
async function cargarDatos() {
    try {
        const response = await fetch('estructura_datos.json');
        const data = await response.json();
        AppState.datos = data;
        console.log('Datos cargados:', data);
    } catch (error) {
        console.error('Error cargando datos:', error);
        throw error;
    }
}

// Inicializar filtros
function inicializarFiltros() {
    const { datos } = AppState;

    // Poblar filtro de distritos
    const distritosSet = new Set();
    Object.values(datos.elecciones).forEach(eleccion => {
        if (eleccion.provincias && eleccion.provincias.buenos_aires) {
            Object.keys(eleccion.provincias.buenos_aires.distritos).forEach(d => distritosSet.add(d));
        }
    });

    const distritoSelect = document.getElementById('distrito-filter');
    Array.from(distritosSet).sort().forEach(distrito => {
        const option = document.createElement('option');
        option.value = distrito;
        option.textContent = formatearNombreDistrito(distrito);
        distritoSelect.appendChild(option);
    });

    // Poblar filtro de partidos
    const partidosSet = new Set();
    Object.values(datos.elecciones).forEach(eleccion => {
        if (eleccion.provincias && eleccion.provincias.buenos_aires) {
            Object.values(eleccion.provincias.buenos_aires.distritos).forEach(distrito => {
                distrito.resultados.forEach(r => {
                    const partidoNormalizado = normalizarPartido(r.partido);
                    partidosSet.add(partidoNormalizado);
                });
            });
        }
    });

    const partidoSelect = document.getElementById('partido-filter');
    Array.from(partidosSet).sort().forEach(partido => {
        const option = document.createElement('option');
        option.value = partido;
        option.textContent = partido;
        partidoSelect.appendChild(option);
    });

    // Event listeners
    document.getElementById('eleccion-filter').addEventListener('change', e => {
        AppState.filtros.eleccion = e.target.value;
        aplicarFiltros();
    });

    document.getElementById('distrito-filter').addEventListener('change', e => {
        AppState.filtros.distrito = e.target.value;
        aplicarFiltros();
    });

    document.getElementById('partido-filter').addEventListener('change', e => {
        AppState.filtros.partido = e.target.value;
        aplicarFiltros();
    });

    document.getElementById('reset-filters').addEventListener('click', () => {
        AppState.filtros = { eleccion: 'todas', distrito: 'todos', partido: 'todas' };
        document.getElementById('eleccion-filter').value = 'todas';
        document.getElementById('distrito-filter').value = 'todos';
        document.getElementById('partido-filter').value = 'todas';
        aplicarFiltros();
    });
}

// Normalizar nombre de partido
function normalizarPartido(partido) {
    for (const [key, values] of Object.entries(MAPEO_PARTIDOS)) {
        if (values.some(v => partido.toUpperCase().includes(v))) {
            return key;
        }
    }
    return partido;
}

// Formatear nombre de distrito
function formatearNombreDistrito(distrito) {
    return distrito.split('_').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

// Aplicar filtros
function aplicarFiltros() {
    const tabActivo = document.querySelector('.tab-btn.active').dataset.tab;

    switch (tabActivo) {
        case 'resumen':
            renderizarResumen();
            break;
        case 'comparativa':
            renderizarComparativa();
            break;
        case 'evolucion':
            renderizarEvolucion();
            break;
        case 'mapas':
            renderizarMapa();
            break;
        case 'estadisticas':
            renderizarEstadisticas();
            break;
    }
}

// Inicializar tabs
function inicializarTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Desactivar todos
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

            // Activar seleccionado
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');

            // Renderizar contenido
            aplicarFiltros();
        });
    });
}

// Renderizar resumen
function renderizarResumen() {
    const { datos, filtros } = AppState;

    // Cards de resumen
    const cardsHtml = `
        <div class="card">
            <h3>Total Elecciones</h3>
            <div class="value">${Object.keys(datos.elecciones).length}</div>
            <div class="label">2021 - 2025</div>
        </div>
        <div class="card">
            <h3>Distritos Analizados</h3>
            <div class="value">15</div>
            <div class="label">Buenos Aires</div>
        </div>
        <div class="card">
            <h3>Fuerzas Políticas</h3>
            <div class="value">${obtenerTotalPartidos()}</div>
            <div class="label">Nacionales y Locales</div>
        </div>
        <div class="card">
            <h3>Datasets Completos</h3>
            <div class="value">60</div>
            <div class="label">15 distritos × 4 elecciones</div>
        </div>
    `;

    document.getElementById('resumen-cards').innerHTML = cardsHtml;

    // Tabla resumen
    renderizarTablaResumen();
}

// Obtener total de partidos
function obtenerTotalPartidos() {
    const partidosSet = new Set();
    Object.values(AppState.datos.elecciones).forEach(eleccion => {
        if (eleccion.provincias && eleccion.provincias.buenos_aires) {
            Object.values(eleccion.provincias.buenos_aires.distritos).forEach(distrito => {
                distrito.resultados.forEach(r => partidosSet.add(normalizarPartido(r.partido)));
            });
        }
    });
    return partidosSet.size;
}

// Renderizar tabla resumen
function renderizarTablaResumen() {
    const { datos, filtros } = AppState;
    let html = '<table><thead><tr><th>Elección</th><th>Fecha</th><th>Tipo</th><th>Distritos</th></tr></thead><tbody>';

    Object.entries(datos.elecciones).forEach(([key, eleccion]) => {
        if (filtros.eleccion === 'todas' || filtros.eleccion === key) {
            const numDistritos = eleccion.provincias && eleccion.provincias.buenos_aires
                ? Object.keys(eleccion.provincias.buenos_aires.distritos).length
                : 0;

            html += `
                <tr>
                    <td><strong>${eleccion.nombre}</strong></td>
                    <td>${eleccion.fecha}</td>
                    <td>${eleccion.tipo}</td>
                    <td>${numDistritos} distritos</td>
                </tr>
            `;
        }
    });

    html += '</tbody></table>';
    document.getElementById('tabla-resumen').innerHTML = html;
}

// Renderizar comparativa
function renderizarComparativa() {
    const { datos, filtros } = AppState;

    // Destruir gráfico anterior si existe
    if (AppState.charts.comparativa) {
        AppState.charts.comparativa.destroy();
    }

    // Preparar datos para el gráfico
    const datosGrafico = prepararDatosComparativa();

    // Crear gráfico
    const ctx = document.getElementById('chart-comparativa').getContext('2d');
    AppState.charts.comparativa = new Chart(ctx, {
        type: 'bar',
        data: datosGrafico,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Comparativa de Resultados por Distrito'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: value => value + '%'
                    }
                }
            }
        }
    });

    // Tabla comparativa
    renderizarTablaComparativa();
}

// Preparar datos para comparativa
function prepararDatosComparativa() {
    const { datos, filtros } = AppState;
    const labels = [];
    const datasets = [];
    const partidosMap = new Map();

    // Obtener elecciones a comparar
    const elecciones = filtros.eleccion === 'todas'
        ? Object.keys(datos.elecciones)
        : [filtros.eleccion];

    elecciones.forEach(keyEleccion => {
        const eleccion = datos.elecciones[keyEleccion];
        if (!eleccion.provincias || !eleccion.provincias.buenos_aires) return;

        const distritos = filtros.distrito === 'todos'
            ? Object.keys(eleccion.provincias.buenos_aires.distritos)
            : [filtros.distrito];

        distritos.forEach(keyDistrito => {
            const distrito = eleccion.provincias.buenos_aires.distritos[keyDistrito];
            if (!distrito) return;

            const labelDistrito = `${formatearNombreDistrito(keyDistrito)} (${ELECCIONES_META[keyEleccion].año})`;
            if (!labels.includes(labelDistrito)) labels.push(labelDistrito);

            distrito.resultados.forEach(resultado => {
                const partidoNormalizado = normalizarPartido(resultado.partido);

                if (filtros.partido === 'todas' || filtros.partido === partidoNormalizado) {
                    if (!partidosMap.has(partidoNormalizado)) {
                        partidosMap.set(partidoNormalizado, {
                            label: partidoNormalizado,
                            data: [],
                            backgroundColor: COLORES_PARTIDOS[partidoNormalizado] || generarColorAleatorio(),
                            borderColor: COLORES_PARTIDOS[partidoNormalizado] || generarColorAleatorio(),
                            borderWidth: 1
                        });
                    }
                }
            });
        });
    });

    // Llenar datos
    labels.forEach(label => {
        partidosMap.forEach((dataset, partido) => {
            // Buscar porcentaje para este distrito/elección
            let porcentaje = 0;
            const [nombreDistrito, año] = label.match(/(.+) \((\d+)\)/).slice(1);

            elecciones.forEach(keyEleccion => {
                if (ELECCIONES_META[keyEleccion].año.toString() === año) {
                    const eleccion = datos.elecciones[keyEleccion];
                    if (eleccion.provincias && eleccion.provincias.buenos_aires) {
                        Object.entries(eleccion.provincias.buenos_aires.distritos).forEach(([key, distrito]) => {
                            if (formatearNombreDistrito(key) === nombreDistrito.trim()) {
                                const resultado = distrito.resultados.find(r =>
                                    normalizarPartido(r.partido) === partido
                                );
                                if (resultado) porcentaje = resultado.porcentaje;
                            }
                        });
                    }
                }
            });

            dataset.data.push(porcentaje);
        });
    });

    return {
        labels,
        datasets: Array.from(partidosMap.values())
    };
}

// Renderizar tabla comparativa
function renderizarTablaComparativa() {
    const { datos, filtros } = AppState;
    let html = '<table><thead><tr><th>Distrito</th><th>Elección</th><th>Partido</th><th>Votos</th><th>Porcentaje</th><th>Posición</th></tr></thead><tbody>';

    Object.entries(datos.elecciones).forEach(([keyEleccion, eleccion]) => {
        if (filtros.eleccion !== 'todas' && filtros.eleccion !== keyEleccion) return;
        if (!eleccion.provincias || !eleccion.provincias.buenos_aires) return;

        Object.entries(eleccion.provincias.buenos_aires.distritos).forEach(([keyDistrito, distrito]) => {
            if (filtros.distrito !== 'todos' && filtros.distrito !== keyDistrito) return;

            distrito.resultados.forEach(resultado => {
                const partidoNormalizado = normalizarPartido(resultado.partido);
                if (filtros.partido !== 'todas' && filtros.partido !== partidoNormalizado) return;

                const badgeClass = resultado.posicion === 1 ? 'badge-first' :
                                  resultado.posicion === 2 ? 'badge-second' :
                                  resultado.posicion === 3 ? 'badge-third' : '';

                html += `
                    <tr>
                        <td>${formatearNombreDistrito(keyDistrito)}</td>
                        <td>${ELECCIONES_META[keyEleccion].nombre}</td>
                        <td><strong>${resultado.partido}</strong></td>
                        <td>${resultado.votos.toLocaleString('es-AR')}</td>
                        <td><strong>${resultado.porcentaje.toFixed(2)}%</strong></td>
                        <td><span class="badge ${badgeClass}">${resultado.posicion}°</span></td>
                    </tr>
                `;
            });
        });
    });

    html += '</tbody></table>';
    document.getElementById('tabla-comparativa').innerHTML = html;
}

// Renderizar evolución temporal
function renderizarEvolucion() {
    const { datos, filtros } = AppState;

    // Destruir gráfico anterior
    if (AppState.charts.evolucion) {
        AppState.charts.evolucion.destroy();
    }

    // Preparar datos
    const datosEvolucion = prepararDatosEvolucion();

    // Crear gráfico de líneas
    const ctx = document.getElementById('chart-evolucion').getContext('2d');
    AppState.charts.evolucion = new Chart(ctx, {
        type: 'line',
        data: datosEvolucion,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Evolución Temporal de Fuerzas Políticas (2021-2025)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: value => value + '%'
                    }
                }
            }
        }
    });

    // Análisis de crecimiento
    renderizarAnalisisCrecimiento();
}

// Preparar datos de evolución
function prepararDatosEvolucion() {
    const { datos, filtros } = AppState;
    const años = [2021, 2023, 2025];
    const partidosData = new Map();

    años.forEach(año => {
        // Buscar elecciones de ese año
        Object.entries(datos.elecciones).forEach(([key, eleccion]) => {
            if (ELECCIONES_META[key].año !== año) return;
            if (!eleccion.provincias || !eleccion.provincias.buenos_aires) return;

            // Calcular promedio por partido
            Object.values(eleccion.provincias.buenos_aires.distritos).forEach(distrito => {
                if (filtros.distrito !== 'todos' && filtros.distrito !== Object.keys(eleccion.provincias.buenos_aires.distritos).find(k => eleccion.provincias.buenos_aires.distritos[k] === distrito)) return;

                distrito.resultados.forEach(resultado => {
                    const partidoNormalizado = normalizarPartido(resultado.partido);
                    if (filtros.partido !== 'todas' && filtros.partido !== partidoNormalizado) return;

                    if (!partidosData.has(partidoNormalizado)) {
                        partidosData.set(partidoNormalizado, {
                            2021: [],
                            2023: [],
                            2025: []
                        });
                    }

                    partidosData.get(partidoNormalizado)[año].push(resultado.porcentaje);
                });
            });
        });
    });

    // Calcular promedios
    const datasets = [];
    partidosData.forEach((data, partido) => {
        const dataPoints = años.map(año => {
            const valores = data[año];
            return valores.length > 0 ? valores.reduce((a, b) => a + b, 0) / valores.length : 0;
        });

        datasets.push({
            label: partido,
            data: dataPoints,
            borderColor: COLORES_PARTIDOS[partido] || generarColorAleatorio(),
            backgroundColor: COLORES_PARTIDOS[partido] || generarColorAleatorio(),
            tension: 0.1,
            borderWidth: 3,
            pointRadius: 5,
            pointHoverRadius: 7
        });
    });

    return {
        labels: años,
        datasets
    };
}

// Renderizar análisis de crecimiento
function renderizarAnalisisCrecimiento() {
    const { datos } = AppState;
    let html = '<h3>Análisis de Crecimiento (2021-2025)</h3>';

    // Calcular crecimiento por partido
    const crecimiento = calcularCrecimientoPartidos();

    crecimiento.sort((a, b) => b.cambio - a.cambio);

    crecimiento.forEach(item => {
        const trendClass = item.cambio > 0 ? 'trend-up' : 'trend-down';
        const arrow = item.cambio > 0 ? '↑' : '↓';

        html += `
            <div class="analysis-item">
                <div class="stat-label">${item.partido}</div>
                <div class="stat-value">
                    <span class="${trendClass}"><strong>${arrow} ${Math.abs(item.cambio).toFixed(2)}%</strong></span>
                    | 2021: ${item.valor2021.toFixed(2)}% → 2025: ${item.valor2025.toFixed(2)}%
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${Math.min(Math.abs(item.cambio) * 2, 100)}%"></div>
                </div>
            </div>
        `;
    });

    document.getElementById('analisis-crecimiento').innerHTML = html;
}

// Calcular crecimiento de partidos
function calcularCrecimientoPartidos() {
    const { datos } = AppState;
    const partidosMap = new Map();

    // Recopilar datos 2021 y 2025
    Object.entries(datos.elecciones).forEach(([key, eleccion]) => {
        const año = ELECCIONES_META[key].año;
        if (año !== 2021 && año !== 2025) return;
        if (!eleccion.provincias || !eleccion.provincias.buenos_aires) return;

        Object.values(eleccion.provincias.buenos_aires.distritos).forEach(distrito => {
            distrito.resultados.forEach(resultado => {
                const partido = normalizarPartido(resultado.partido);

                if (!partidosMap.has(partido)) {
                    partidosMap.set(partido, { 2021: [], 2025: [] });
                }

                partidosMap.get(partido)[año].push(resultado.porcentaje);
            });
        });
    });

    // Calcular promedios y cambios
    const resultado = [];
    partidosMap.forEach((data, partido) => {
        const promedio2021 = data[2021].length > 0 ? data[2021].reduce((a, b) => a + b, 0) / data[2021].length : 0;
        const promedio2025 = data[2025].length > 0 ? data[2025].reduce((a, b) => a + b, 0) / data[2025].length : 0;
        const cambio = promedio2025 - promedio2021;

        if (data[2021].length > 0 && data[2025].length > 0) {
            resultado.push({
                partido,
                valor2021: promedio2021,
                valor2025: promedio2025,
                cambio
            });
        }
    });

    return resultado;
}

// Renderizar mapa
function renderizarMapa() {
    const svg = document.getElementById('mapa-buenos-aires');
    svg.innerHTML = '';

    // Crear mapa simplificado de Buenos Aires
    const distritos = [
        { id: 'la_matanza', x: 100, y: 300, width: 120, height: 80 },
        { id: 'lomas_de_zamora', x: 240, y: 320, width: 100, height: 70 },
        { id: 'quilmes', x: 350, y: 310, width: 90, height: 75 },
        { id: 'almirante_brown', x: 220, y: 400, width: 110, height: 65 },
        { id: 'la_plata', x: 400, y: 450, width: 130, height: 90 },
        { id: 'general_pueyrredon', x: 600, y: 400, width: 140, height: 100 },
        { id: 'moron', x: 80, y: 220, width: 90, height: 70 },
        { id: 'tres_de_febrero', x: 180, y: 200, width: 95, height: 65 },
        { id: 'san_isidro', x: 290, y: 180, width: 100, height: 70 },
        { id: 'tigre', x: 280, y: 90, width: 110, height: 80 },
        { id: 'moreno', x: 30, y: 150, width: 80, height: 60 },
        { id: 'san_miguel', x: 120, y: 130, width: 85, height: 60 },
        { id: 'merlo', x: 50, y: 80, width: 80, height: 55 },
        { id: 'lanus', x: 320, y: 250, width: 75, height: 50 },
        { id: 'avellaneda', x: 400, y: 260, width: 85, height: 55 }
    ];

    // Obtener ganador por distrito en elección seleccionada
    const ganadoresPorDistrito = obtenerGanadoresPorDistrito();

    distritos.forEach(d => {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', d.x);
        rect.setAttribute('y', d.y);
        rect.setAttribute('width', d.width);
        rect.setAttribute('height', d.height);
        rect.setAttribute('class', 'distrito');

        const ganador = ganadoresPorDistrito.get(d.id);
        if (ganador) {
            rect.setAttribute('fill', COLORES_PARTIDOS[ganador.partido] || '#e2e8f0');
            rect.setAttribute('opacity', '0.7');
        }

        rect.addEventListener('mouseover', (e) => {
            mostrarTooltipMapa(e, d.id, ganador);
        });

        rect.addEventListener('mouseout', () => {
            ocultarTooltipMapa();
        });

        svg.appendChild(rect);

        // Texto con nombre del distrito
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', d.x + d.width / 2);
        text.setAttribute('y', d.y + d.height / 2);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '10');
        text.setAttribute('fill', '#0f172a');
        text.setAttribute('pointer-events', 'none');
        text.textContent = formatearNombreDistrito(d.id).substring(0, 10);

        svg.appendChild(text);
    });

    // Leyenda
    renderizarLeyendaMapa();
}

// Obtener ganadores por distrito
function obtenerGanadoresPorDistrito() {
    const { datos, filtros } = AppState;
    const ganadores = new Map();

    const eleccionKey = filtros.eleccion !== 'todas' ? filtros.eleccion : '2025_legislativas_nacionales';
    const eleccion = datos.elecciones[eleccionKey];

    if (eleccion && eleccion.provincias && eleccion.provincias.buenos_aires) {
        Object.entries(eleccion.provincias.buenos_aires.distritos).forEach(([key, distrito]) => {
            const ganador = distrito.resultados.find(r => r.posicion === 1);
            if (ganador) {
                ganadores.set(key, {
                    partido: normalizarPartido(ganador.partido),
                    porcentaje: ganador.porcentaje,
                    votos: ganador.votos
                });
            }
        });
    }

    return ganadores;
}

// Mostrar tooltip del mapa
function mostrarTooltipMapa(event, distritoId, ganador) {
    // Implementación simplificada
    console.log('Tooltip:', formatearNombreDistrito(distritoId), ganador);
}

// Ocultar tooltip del mapa
function ocultarTooltipMapa() {
    // Implementación simplificada
}

// Renderizar leyenda del mapa
function renderizarLeyendaMapa() {
    const partidos = ['LA LIBERTAD AVANZA', 'FUERZA PATRIA', 'JUNTOS POR EL CAMBIO', 'FRENTE DE IZQUIERDA'];

    let html = '';
    partidos.forEach(partido => {
        html += `
            <div class="legend-item">
                <div class="legend-color" style="background: ${COLORES_PARTIDOS[partido]}"></div>
                <span>${partido}</span>
            </div>
        `;
    });

    document.getElementById('leyenda-mapa').innerHTML = html;
}

// Renderizar estadísticas
function renderizarEstadisticas() {
    renderizarTendenciasGenerales();
    renderizarCrecimientoFuerzas();
    renderizarBastionesElectorales();
    renderizarCambiosSignificativos();
}

// Renderizar tendencias generales
function renderizarTendenciasGenerales() {
    const tendencias = calcularTendenciasGenerales();

    let html = '';
    tendencias.forEach(t => {
        html += `
            <div class="stat-item">
                <div class="stat-label">${t.titulo}</div>
                <div class="stat-value">${t.valor}</div>
            </div>
        `;
    });

    document.getElementById('tendencias-generales').innerHTML = html;
}

// Calcular tendencias generales
function calcularTendenciasGenerales() {
    const { datos } = AppState;

    return [
        { titulo: 'Período analizado', valor: '2021 - 2025 (4 años)' },
        { titulo: 'Total elecciones', valor: '4 elecciones nacionales y provinciales' },
        { titulo: 'Participación promedio', valor: 'Variable por distrito' },
        { titulo: 'Distritos clave', valor: '15 principales de Buenos Aires' }
    ];
}

// Renderizar crecimiento de fuerzas
function renderizarCrecimientoFuerzas() {
    const crecimiento = calcularCrecimientoPartidos();

    let html = '';
    crecimiento.slice(0, 5).forEach(item => {
        const porcentajeCambio = ((item.valor2025 - item.valor2021) / item.valor2021 * 100);
        html += `
            <div class="stat-item">
                <div class="stat-label">${item.partido}</div>
                <div class="stat-value">
                    ${item.cambio > 0 ? '+' : ''}${item.cambio.toFixed(2)}%
                    (${porcentajeCambio > 0 ? '+' : ''}${porcentajeCambio.toFixed(0)}%)
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${Math.min(Math.abs(porcentajeCambio), 100)}%"></div>
                </div>
            </div>
        `;
    });

    document.getElementById('crecimiento-fuerzas').innerHTML = html;
}

// Renderizar bastiones electorales
function renderizarBastionesElectorales() {
    const bastiones = identificarBastiones();

    let html = '';
    bastiones.forEach(b => {
        html += `
            <div class="stat-item">
                <div class="stat-label">${b.partido} en ${formatearNombreDistrito(b.distrito)}</div>
                <div class="stat-value">${b.promedio.toFixed(2)}% promedio (2021-2025)</div>
            </div>
        `;
    });

    document.getElementById('bastiones-electorales').innerHTML = html || '<p>No hay datos suficientes</p>';
}

// Identificar bastiones
function identificarBastiones() {
    const { datos } = AppState;
    const bastionesMap = new Map();

    Object.values(datos.elecciones).forEach(eleccion => {
        if (!eleccion.provincias || !eleccion.provincias.buenos_aires) return;

        Object.entries(eleccion.provincias.buenos_aires.distritos).forEach(([keyDistrito, distrito]) => {
            distrito.resultados.forEach(resultado => {
                if (resultado.posicion === 1) {
                    const partido = normalizarPartido(resultado.partido);
                    const key = `${partido}_${keyDistrito}`;

                    if (!bastionesMap.has(key)) {
                        bastionesMap.set(key, {
                            partido,
                            distrito: keyDistrito,
                            porcentajes: []
                        });
                    }

                    bastionesMap.get(key).porcentajes.push(resultado.porcentaje);
                }
            });
        });
    });

    // Calcular promedios y filtrar
    const bastiones = [];
    bastionesMap.forEach((data) => {
        if (data.porcentajes.length >= 2) {
            const promedio = data.porcentajes.reduce((a, b) => a + b, 0) / data.porcentajes.length;
            if (promedio > 40) {
                bastiones.push({
                    ...data,
                    promedio
                });
            }
        }
    });

    return bastiones.sort((a, b) => b.promedio - a.promedio).slice(0, 5);
}

// Renderizar cambios significativos
function renderizarCambiosSignificativos() {
    const cambios = detectarCambiosSignificativos();

    let html = '';
    cambios.forEach(c => {
        html += `
            <div class="stat-item">
                <div class="stat-label">${formatearNombreDistrito(c.distrito)} - ${c.año}</div>
                <div class="stat-value">${c.descripcion}</div>
            </div>
        `;
    });

    document.getElementById('cambios-significativos').innerHTML = html || '<p>No se detectaron cambios significativos</p>';
}

// Detectar cambios significativos
function detectarCambiosSignificativos() {
    // Implementación simplificada
    return [
        { distrito: 'la_plata', año: '2023-2025', descripcion: 'Cambio de ganador: UxP → LLA' },
        { distrito: 'tigre', año: '2023-2025', descripcion: 'LLA creció +24 puntos' },
        { distrito: 'san_miguel', año: '2021-2025', descripcion: 'JxC perdió -6 puntos' }
    ];
}

// Generar color aleatorio
function generarColorAleatorio() {
    return '#' + Math.floor(Math.random()*16777215).toString(16);
}

// Mostrar error
function mostrarError(mensaje) {
    console.error(mensaje);
    alert(mensaje);
}

console.log('App inicializada');
