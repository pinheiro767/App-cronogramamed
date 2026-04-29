const CRONOGRAMA = [
  {semana:1, data:"13/03/2026", tipo:"T", conteudo:"Apresentação da disciplina/Introdução à Anatomia", professora:"Carmem"},

  {semana:2, data:"16/03/2026", tipo:"T", conteudo:"Planos e eixos de movimentos do corpo humano", professora:"Carmem"},
  {semana:2, data:"17/03/2026", tipo:"P", conteudo:"P3/4: Introdução e Planos e eixos de movimentos do corpo humano", professora:"Carmem"},
  {semana:2, data:"18/03/2026", tipo:"P", conteudo:"P1/2: Introdução e Planos e eixos de movimentos do corpo humano", professora:"Carmem"},
  {semana:2, data:"20/03/2026", tipo:"T", conteudo:"Osteologia", professora:"Carmem"},

  {semana:3, data:"23/03/2026", tipo:"T", conteudo:"Osteologia", professora:"Carmem"},
  {semana:3, data:"24/03/2026", tipo:"P", conteudo:"P3/4: Osteologia – Esqueleto Axial", professora:"Carmem"},
  {semana:3, data:"25/03/2026", tipo:"P", conteudo:"P1/2: Osteologia – Esqueleto Axial", professora:"Carmem"},
  {semana:3, data:"27/03/2026", tipo:"T", conteudo:"Artrologia – Generalidades e Classificações", professora:"Carmem"},

  {semana:4, data:"30/03/2026", tipo:"T", conteudo:"Artrologia – Por segmentos corpóreos", professora:"Carmem"},
  {semana:4, data:"31/03/2026", tipo:"P", conteudo:"P3/4: Osteologia – Esqueleto Apendicular", professora:"Carmem"},
  {semana:4, data:"01/04/2026", tipo:"P", conteudo:"P1/2: Osteologia – Esqueleto Apendicular", professora:"Carmem"},
  {semana:4, data:"03/04/2026", tipo:"FERIADO", conteudo:"FERIADO", professora:""},

  {semana:5, data:"06/04/2026", tipo:"T", conteudo:"Miologia – Generalidades e Classificações", professora:"Carmem"},
  {semana:5, data:"07/04/2026", tipo:"P", conteudo:"P3/4: Artrologia", professora:"Carmem"},
  {semana:5, data:"08/04/2026", tipo:"P", conteudo:"P1/2: Artrologia", professora:"Carmem"},
  {semana:5, data:"10/04/2026", tipo:"T", conteudo:"Miologia – Dorso e Tórax + Introdução topográfica de MMSS", professora:"Carmem"},

  {semana:6, data:"13/04/2026", tipo:"T", conteudo:"Revisão geral de aparelho locomotor / ajuste manuscrito: palestra Dr. Murilo Otani", professora:"Carmem"},
  {semana:6, data:"14/04/2026", tipo:"P", conteudo:"P3/4: Miologia – Generalidades e Classificações", professora:"Carmem"},
  {semana:6, data:"15/04/2026", tipo:"P", conteudo:"P1/2: Miologia – Generalidades e Classificações", professora:"Carmem"},
  {semana:6, data:"17/04/2026", tipo:"T", conteudo:"Topográfica 1 MS – Estruturas fasciais e drenagem / ajuste manuscrito: Seminário Integrador (HU)", professora:"Carmem"},

  {semana:7, data:"20/04/2026", tipo:"FERIADO", conteudo:"FERIADO / Topográfica 2 MS – Regiões peitoral, escapular e axila", professora:"Carmem"},
  {semana:7, data:"21/04/2026", tipo:"FERIADO", conteudo:"P: FERIADO", professora:""},
  {semana:7, data:"22/04/2026", tipo:"P", conteudo:"P1-4: Miologia – Dorso e Tórax", professora:"Carmem"},
  {semana:7, data:"24/04/2026", tipo:"T", conteudo:"Topográfica 3 MS – Plexo braquial, braço, fossa cubital e antebraço", professora:"Carmem"},

  {semana:8, data:"27/04/2026", tipo:"T", conteudo:"Topográfica 4 MS – Mão", professora:"Carmem"},
  {semana:8, data:"28/04/2026", tipo:"P", conteudo:"P3/4: Revisão geral de aparelho locomotor", professora:"Carmem"},
  {semana:8, data:"29/04/2026", tipo:"P", conteudo:"P1/2: Revisão geral de aparelho locomotor", professora:"Carmem"},
  {semana:8, data:"01/05/2026", tipo:"FERIADO", conteudo:"FERIADO", professora:""},

  {semana:9, data:"04/05/2026", tipo:"T", conteudo:"Topográfica 1 MI – Estruturas fasciais, drenagem e região anterior da coxa", professora:"Carmem"},
  {semana:9, data:"05/05/2026", tipo:"P", conteudo:"P3/4: Topográfica 1 MS – Estruturas fasciais, drenagem, regiões peitoral, escapular e axila", professora:"Carmem"},
  {semana:9, data:"06/05/2026", tipo:"P", conteudo:"P1/2: Topográfica 1 MS – Estruturas fasciais, drenagem, regiões peitoral, escapular e axila", professora:"Carmem"},
  {semana:9, data:"08/05/2026", tipo:"PROVA", conteudo:"T/P: PROVA 1 (Introdução + Aparelho Locomotor)", professora:"Carmem/Juliana"},

  {semana:10, data:"11/05/2026", tipo:"T", conteudo:"Topográfica 2 MI – Regiões glútea e femoral posterior", professora:"Carmem"},
  {semana:10, data:"12/05/2026", tipo:"P", conteudo:"P3/4: Topográfica 2 MS – Plexo braquial, braço, fossa cubital e antebraço", professora:"Carmem"},
  {semana:10, data:"13/05/2026", tipo:"P", conteudo:"P1/2: Topográfica 2 MS – Plexo braquial, braço, fossa cubital e antebraço", professora:"Carmem"},
  {semana:10, data:"15/05/2026", tipo:"T", conteudo:"Topográfica 3 MI – Fossa poplítea e regiões anterior, lateral e posterior de perna", professora:"Carmem"},

  {semana:11, data:"18/05/2026", tipo:"T", conteudo:"Topográfica 4 MI – Pé", professora:"Carmem"},
  {semana:11, data:"19/05/2026", tipo:"P", conteudo:"P3/4: Topográfica 1 MI – Estruturas fasciais, drenagem, regiões anterior da coxa, glútea e femoral posterior", professora:"Carmem"},
  {semana:11, data:"20/05/2026", tipo:"P", conteudo:"P1/2: Topográfica 1 MI – Estruturas fasciais, drenagem, regiões anterior da coxa, glútea e femoral posterior", professora:"Carmem"},
  {semana:11, data:"22/05/2026", tipo:"T", conteudo:"Revisão geral de topográfica de membros", professora:"Carmem"},

  {semana:12, data:"25/05/2026", tipo:"T", conteudo:"Olho", professora:"Carmem"},
  {semana:12, data:"26/05/2026", tipo:"P", conteudo:"P3/4: Topográfica 2 MI – Fossa poplítea e regiões anterior, lateral e posterior de perna", professora:"Carmem"},
  {semana:12, data:"27/05/2026", tipo:"P", conteudo:"P1/2: Topográfica 2 MI – Fossa poplítea e regiões anterior, lateral e posterior de perna", professora:"Carmem"},
  {semana:12, data:"29/05/2026", tipo:"P", conteudo:"P1-4: Olho", professora:"Carmem"},

  {semana:13, data:"01/06/2026", tipo:"T", conteudo:"Medula Espinal", professora:"Sônia"},
  {semana:13, data:"02/06/2026", tipo:"P", conteudo:"P3/4: Revisão geral de topográfica de membros", professora:"Carmem"},
  {semana:13, data:"03/06/2026", tipo:"P", conteudo:"P1/2: Revisão geral de topográfica de membros", professora:"Carmem"},
  {semana:13, data:"05/06/2026", tipo:"PROVA", conteudo:"T/P: PROVA 2", professora:"Carmem/Sônia"},

  {semana:14, data:"08/06/2026", tipo:"T", conteudo:"Medula espinal – Vias", professora:"Sônia"},
  {semana:14, data:"09/06/2026", tipo:"P", conteudo:"P3/4: Prática + Nervos espinais", professora:"Sônia"},
  {semana:14, data:"10/06/2026", tipo:"P", conteudo:"P1/2: Prática + Nervos espinais", professora:"Sônia"},
  {semana:14, data:"12/06/2026", tipo:"T", conteudo:"Tronco encefálico", professora:"Sônia"},

  {semana:15, data:"15/06/2026", tipo:"T", conteudo:"Tronco encefálico", professora:"Sônia"},
  {semana:15, data:"16/06/2026", tipo:"P", conteudo:"P3/4: Meninges/LCE + Prática", professora:"Sônia"},
  {semana:15, data:"17/06/2026", tipo:"P", conteudo:"P1/2: Meninges/LCE + Prática", professora:"Sônia"},
  {semana:15, data:"19/06/2026", tipo:"T", conteudo:"Diencéfalo", professora:"Sônia"},

  {semana:16, data:"22/06/2026", tipo:"T", conteudo:"Diencéfalo", professora:"Sônia"},
  {semana:16, data:"23/06/2026", tipo:"P", conteudo:"P3/4: Nervos cranianos + Prática", professora:"Sônia"},
  {semana:16, data:"24/06/2026", tipo:"P", conteudo:"P1/2: Nervos cranianos + Prática", professora:"Sônia"},
  {semana:16, data:"26/06/2026", tipo:"PROVA", conteudo:"T/P: PROVA 3 (Teórica)", professora:"Sônia/Carmem"},

  {semana:17, data:"29/06/2026", tipo:"T", conteudo:"Telencéfalo", professora:"Sônia"},
  {semana:17, data:"30/06/2026", tipo:"P", conteudo:"P3/4: Prática", professora:"Sônia"},
  {semana:17, data:"01/07/2026", tipo:"P", conteudo:"P1/2: Prática", professora:"Sônia"},
  {semana:17, data:"03/07/2026", tipo:"T", conteudo:"Telencéfalo", professora:"Sônia"},

  {semana:18, data:"06/07/2026", tipo:"T", conteudo:"Núcleos da base", professora:"Sônia"},
  {semana:18, data:"07/07/2026", tipo:"P", conteudo:"P3/4: Telencéfalo + SNA", professora:"Sônia"}
];
