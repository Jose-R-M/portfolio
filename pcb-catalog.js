/*
 * Catálogo JRM. Para añadir una PCB, incluye una entrada en BOARDS con sus
 * textos en es/en/ca, imagen (si existe), categoría y estado verificable.
 * Los datos sensibles y los esquemas de cliente no deben publicarse.
 */
(() => {
  const lx = (es,en,ca) => ({es,en,ca});
  const BOARDS = [
    {
      id:'hybrid', image:'assets/controller-hybrid.webp', type:'power', state:'built',
      title:lx('Controlador híbrido de energía','Hybrid energy controller','Controlador híbrid d’energia'),
      description:lx('Alimentación solar MPPT, red y batería de respaldo para displays conectados.','Solar MPPT, mains and battery backup for connected displays.','Alimentació solar MPPT, xarxa i bateria de suport per a displays connectats.'),
      specs:['STM32','NB-IoT','RS485','MPPT'],
      details:lx(['Gestión de tres fuentes de energía: red, solar y batería.','Microcontrolador STM32 de bajo consumo, comunicación celular y RS485.','Integración con displays LED y E-Ink y preparación para fabricación.'],['Three energy sources: mains, solar and battery.','Low-power STM32, cellular communication and RS485.','LED and E-Ink display integration and manufacturing preparation.'],['Gestió de tres fonts d’energia: xarxa, solar i bateria.','Microcontrolador STM32 de baix consum, comunicació cel·lular i RS485.','Integració amb displays LED i E-Ink i preparació per a fabricació.'])
    },{
      id:'battery', image:'assets/controller-battery.webp', type:'power', state:'built',
      title:lx('Controlador alimentado por batería','Battery-powered controller','Controlador alimentat per bateria'),
      description:lx('Primera arquitectura de alimentación autónoma con conectividad y control de displays.','Initial standalone battery architecture with connectivity and display control.','Primera arquitectura d’alimentació autònoma amb connectivitat i control de displays.'),
      specs:['STM32','Battery','NB-IoT','RS485'],
      details:lx(['Diseño inicial de la familia de controladores.','Electrónica y firmware concebidos para minimizar el consumo.','Control e integración de periféricos y comunicación con displays.'],['Initial design in the controller family.','Electronics and firmware designed to minimize consumption.','Peripheral integration and display communication.'],['Disseny inicial de la família de controladors.','Electrònica i firmware concebuts per minimitzar el consum.','Integració de perifèrics i comunicació amb displays.'])
    },{
      id:'solar', image:'assets/controller-solar.webp', type:'power', state:'built',
      title:lx('Controlador solar con MPPT','Solar MPPT controller','Controlador solar amb MPPT'),
      description:lx('Arquitectura de alimentación solar con recarga y funcionamiento autónomo desde batería.','Solar power architecture with charging and autonomous battery operation.','Arquitectura solar amb recàrrega i funcionament autònom des de bateria.'),
      specs:['MPPT','Battery','NB-IoT','RS485'],
      details:lx(['Alimentación solar y gestión de carga por MPPT.','Batería de respaldo para periodos sin irradiación suficiente.','Interfaces de comunicación para el control de displays.'],['Solar input and MPPT charging.','Backup battery for periods with insufficient sunlight.','Communication interfaces for display control.'],['Alimentació solar i gestió de càrrega MPPT.','Bateria de suport per a períodes sense irradiació suficient.','Interfícies de comunicació per al control de displays.'])
    },{
      id:'mains', image:'assets/controller-mains.webp',type:'power',state:'built',
      title:lx('Controlador de red con respaldo','Mains controller with battery backup','Controlador de xarxa amb suport de bateria'),
      description:lx('Versión para instalaciones con red eléctrica y batería ante interrupciones.','Version for mains-powered installations with backup battery.','Versió per a instal·lacions amb xarxa elèctrica i bateria davant interrupcions.'),
      specs:['AC / DC','Battery','NB-IoT','RS485'],
      details:lx(['Conversión de alimentación de red e integración de recarga.','Batería de respaldo para continuidad operativa.','Arquitectura adaptada a instalaciones con red eléctrica, sin etapa MPPT.'],['Mains conversion and charging integration.','Backup battery for operational continuity.','Architecture for mains-powered installations, without an MPPT stage.'],['Conversió d’alimentació de xarxa i integració de recàrrega.','Bateria de suport per a continuïtat operativa.','Arquitectura per a instal·lacions amb xarxa, sense MPPT.'])
    },{
      id:'io',image:'assets/industrial-io.webp',type:'industrial',state:'design',
      title:lx('Placa industrial de E/S','Industrial I/O board','Placa industrial d’E/S'),
      description:lx('Diseño de cuatro capas con entradas y salidas analógicas/digitales, aislamiento y RS485.','Four-layer design with analog/digital I/O, isolation and RS485.','Disseny de quatre capes amb E/S analògiques/digitals, aïllament i RS485.'),
      specs:['4 layers','RS485','I/O','DFM'],
      details:lx(['Arquitectura de entradas y salidas para automatización industrial.','Layout de cuatro capas, planos de referencia, protección y separación de dominios.','Evaluación técnica de ingeniería; no se ha fabricado físicamente.'],['I/O architecture for industrial automation.','Four-layer layout, reference planes, protection and domain separation.','Engineering assessment; not physically manufactured.'],['Arquitectura d’entrades i sortides per a automatització industrial.','Layout de quatre capes, plans de referència, protecció i separació de dominis.','Avaluació tècnica d’enginyeria; no s’ha fabricat físicament.'])
    },{
      id:'timer',image:null,type:'embedded',state:'progress',
      title:lx('Temporizador binario por LEDs','Binary LED timer','Temporitzador binari per LEDs'),
      description:lx('Proyecto en desarrollo de una PCB compacta con indicadores LED de emisión lateral y pulsador.','A compact PCB in development with side-emitting LED indicators and a push button.','Projecte en desenvolupament d’una PCB compacta amb indicadors LED d’emissió lateral i polsador.'),
      specs:['SMD','LED','User interface'],
      details:lx(['Selección de LEDs SMD de emisión lateral a 90° para visualizar desde el borde de la PCB.','Selección de pulsador y evaluación de luminosidad para distinguir los indicadores.','Diseño en desarrollo; sin fotografías ni resultados de validación publicados.'],['Selection of 90° side-emitting SMD LEDs for viewing from the PCB edge.','Push-button selection and brightness evaluation to distinguish indicators.','Design in development; no photos or validation results published.'],['Selecció de LEDs SMD d’emissió lateral a 90° per visualitzar des de la vora de la PCB.','Selecció de polsador i avaluació de lluminositat per distingir els indicadors.','Disseny en desenvolupament; sense fotografies ni resultats de validació publicats.'])
    }
  ];
  const labels = {
    all:lx('Todos','All','Tots'),power:lx('Gestión energética','Energy management','Gestió energètica'),
    industrial:lx('Automatización','Automation','Automatització'),embedded:lx('Embebidos','Embedded','Encastats'),
    built:lx('Familia fabricada','Manufactured family','Família fabricada'),
    design:lx('Diseño no fabricado','Unmanufactured design','Disseny no fabricat'),
    progress:lx('En desarrollo','In development','En desenvolupament'),
    detail:lx('Ver ficha técnica →','View technical profile →','Veure fitxa tècnica →'),
    details:lx('Arquitectura y aportación','Architecture and contribution','Arquitectura i aportació'),
    preview:lx('Visualización 3D anonimizada','Anonymized 3D visualization','Visualització 3D anonimitzada'),
    noimage:lx('Proyecto SMD · sin imagen publicada','SMD project · no published image','Projecte SMD · sense imatge publicada'),
    source:lx('Consultar portfolio PDF','View portfolio PDF','Consultar portafoli PDF'),
    close:lx('Cerrar','Close','Tancar')
  };
  const dom=(name,cls,value) => {const e=document.createElement(name);if(cls)e.className=cls;if(value)e.textContent=value;return e};
  const getLang=()=>['en','ca'].includes(document.documentElement.lang)?document.documentElement.lang:'es';
  const t=(value)=>value[getLang()]||value.es;
  let filter='all', activeBoard=null, trigger=null;
  const grid=document.getElementById('catalog-grid'),filters=document.getElementById('catalog-filters'),dialog=document.getElementById('pcb-detail'),detail=document.getElementById('pcb-detail-content');
  if(!grid||!filters||!dialog)return;
  function tags(board){const g=dom('div','project-tags');board.specs.forEach(tag=>g.append(dom('span','',tag)));return g}
  function image(board){const media=dom('div','pcb-card-media');if(board.image){const img=dom('img');img.src=board.image;img.alt=t(board.title)+' — '+t(labels.preview);img.loading='lazy';media.append(img)}else{media.append(dom('span','pcb-state',t(labels.noimage)))}return media}
  function open(board,button){
    activeBoard=board;trigger=button;renderDetail();dialog.showModal();document.body.style.overflow='hidden';
  }
  function renderDetail(){
    if(!activeBoard)return;
    const b=activeBoard;detail.replaceChildren();detail.append(dom('span','pcb-state',t(labels[b.state])));
    const heading=dom('h2','',t(b.title));heading.id='pcb-detail-title';detail.append(heading);
    detail.append(dom('p','',t(b.description)));
    if(b.image){const im=dom('img');im.src=b.image;im.alt=t(b.title)+' — '+t(labels.preview);detail.append(im);detail.append(dom('p','catalog-footnote',t(labels.preview)))}
    detail.append(tags(b));detail.append(dom('h3','',t(labels.details)));const ul=dom('ul');t(b.details).forEach(item=>ul.append(dom('li','',item)));detail.append(ul);
    if(b.image){const a=dom('a','btn btn-secondary',t(labels.source));a.href='assets/Engineering_Portfolio.pdf';a.target='_blank';a.rel='noopener';detail.append(a)}
    dialog.querySelector('.pcb-detail-close').setAttribute('aria-label',t(labels.close));
  }
  function render(){
    filters.replaceChildren();['all','power','industrial','embedded'].forEach(key=>{
      const btn=dom('button','',t(labels[key]));btn.type='button';btn.setAttribute('aria-pressed',String(filter===key));
      btn.addEventListener('click',()=>{filter=key;render();filters.querySelector('[aria-pressed="true"]').focus()});filters.append(btn)
    });
    grid.replaceChildren();
    BOARDS.filter(b=>filter==='all'||b.type===filter).forEach(board=>{
      const button=dom('button','pcb-card');button.type='button';button.dataset.board=board.id;button.setAttribute('aria-haspopup','dialog');
      button.append(image(board));const text=dom('div','pcb-card-content');
      text.append(dom('span','pcb-state',t(labels[board.state])));text.append(dom('h4','',t(board.title)));text.append(dom('p','',t(board.description)));text.append(tags(board));text.append(dom('span','project-more',t(labels.detail)));button.append(text);
      button.addEventListener('click',()=>open(board,button));grid.append(button);
    });
    if(dialog.open)renderDetail()
  }
  dialog.querySelector('.pcb-detail-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  dialog.addEventListener('close',()=>{document.body.style.overflow='';if(trigger?.isConnected)trigger.focus();activeBoard=null;trigger=null});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
})();
