// Gerado de FICHAS_DIGITAIS_ETAs_INTERIOR_TABLET.xlsx (REV17) – não editar à mão
const CFG = {
 "versaoFicha": "REV17",
 "etas": [
  {
   "n": 2,
   "nome": "Santana",
   "nomeFicha": "ETA 2 – Santana",
   "aba": "ETA2 DIÁRIO",
   "descricao": "3 filtros lentos → reservatório 20 m³ → filtro pressurizado de zeólita → calha triangular",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita (obrigatória)",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Macromedidor – 1º e último dia do mês",
     "label_ficha": "Macromedidor – 1º e último dia do mês",
     "un": "leitura m³",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 999999999.0,
     "lembrete": "1º e último dia do mês"
    },
    {
     "col": "G",
     "label": "Calha – lâmina d'água",
     "label_ficha": "Calha – lâmina d'água (OBRIGATÓRIA)",
     "un": "cm",
     "tipo": "num",
     "papel": "calha",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": true,
     "min": 0.0,
     "max": 100.0
    },
    {
     "col": "H",
     "label": "Dosador de cloro",
     "label_ficha": "Dosador de cloro",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "I",
     "label": "Dosador de flúor",
     "label_ficha": "Dosador de flúor",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "J",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "K",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "M",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "P",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "Q",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "R",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "S",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "V",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "W",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "X",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false
    }
   ],
   "alteracoes": true,
   "filtrosLentos": 3,
   "zeolita": true,
   "pressurizado": false,
   "unidades": [
    "Filtro lento 1",
    "Filtro lento 2",
    "Filtro lento 3",
    "Filtro de zeólita"
   ],
   "produtos": [
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "R",
     "dens": 1.2,
     "uso": "S"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "T",
     "dens": 1.2,
     "uso": "U"
    },
    {
     "nome": "Ortopolifosfato",
     "un": "L",
     "rec": "V",
     "dens": 1,
     "uso": "W"
    }
   ]
  },
  {
   "n": 3,
   "nome": "Rio Café",
   "nomeFicha": "ETA 3 – Rio Café",
   "aba": "ETA3 DIÁRIO",
   "descricao": "2 filtros lentos → calha triangular → desinfecção e fluoretação",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita (obrigatória)",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Calha – lâmina d'água",
     "label_ficha": "Calha – lâmina d'água (OBRIGATÓRIA)",
     "un": "cm",
     "tipo": "num",
     "papel": "calha",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": true,
     "min": 0.0,
     "max": 100.0
    },
    {
     "col": "G",
     "label": "Dosador de cloro",
     "label_ficha": "Dosador de cloro",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "H",
     "label": "Dosador de flúor",
     "label_ficha": "Dosador de flúor",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "I",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "J",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "K",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "M",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "P",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "Q",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "R",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "S",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false
    }
   ],
   "alteracoes": true,
   "filtrosLentos": 2,
   "zeolita": false,
   "pressurizado": false,
   "unidades": [
    "Filtro lento 1",
    "Filtro lento 2"
   ],
   "produtos": [
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "Q",
     "dens": 1.2,
     "uso": "R"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "S",
     "dens": 1.2,
     "uso": "T"
    }
   ]
  },
  {
   "n": 4,
   "nome": "Rio Salto",
   "nomeFicha": "ETA 4 – Rio Salto",
   "aba": "ETA4 DIÁRIO",
   "descricao": "1 filtro lento → reservatório → filtro pressurizado de zeólita → calha triangular",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita (obrigatória)",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Macromedidor saída do filtro (volume produzido)",
     "label_ficha": "Macromedidor saída do filtro (volume produzido)",
     "un": "leitura m³",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 999999999.0
    },
    {
     "col": "G",
     "label": "Calha – lâmina d'água",
     "label_ficha": "Calha – lâmina d'água (opcional)",
     "un": "cm",
     "tipo": "num",
     "papel": "calha",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 100.0
    },
    {
     "col": "H",
     "label": "Dosador de cloro",
     "label_ficha": "Dosador de cloro",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "I",
     "label": "Dosador de flúor",
     "label_ficha": "Dosador de flúor",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "J",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "K",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "M",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "P",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "Q",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "R",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "S",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "V",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false
    }
   ],
   "alteracoes": false,
   "filtrosLentos": 1,
   "zeolita": true,
   "pressurizado": false,
   "unidades": [
    "Filtro lento 1",
    "Filtro de zeólita"
   ],
   "produtos": [
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "R",
     "dens": 1.2,
     "uso": "S"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "T",
     "dens": 1.2,
     "uso": "U"
    }
   ]
  },
  {
   "n": 5,
   "nome": "Rio Maior",
   "nomeFicha": "ETA 5 – Rio Maior",
   "aba": "ETA5 DIÁRIO",
   "descricao": "poço → filtro pressurizado de zeólita → macromedidor de saída → recalque para a Palmeira do Meio",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Macromedidor do poço",
     "label_ficha": "Macromedidor do poço",
     "un": "m³ (1º e último dia)",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 999999999.0,
     "lembrete": "1º e último dia do mês"
    },
    {
     "col": "G",
     "label": "Macromedidor saída do filtro",
     "label_ficha": "Macromedidor saída do filtro",
     "un": "leitura m³",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 999999999.0
    },
    {
     "col": "H",
     "label": "Horímetro Bomba 1 – Palmeira do Meio",
     "label_ficha": "Horímetro Bomba 1 – Palmeira do Meio",
     "un": "h",
     "tipo": "num",
     "papel": "horimetro",
     "grupo": "HORÍMETROS",
     "obrig": false,
     "min": 0.0,
     "max": 9999999.0
    },
    {
     "col": "I",
     "label": "Horímetro Bomba 2 – Palmeira do Meio",
     "label_ficha": "Horímetro Bomba 2 – Palmeira do Meio",
     "un": "h",
     "tipo": "num",
     "papel": "horimetro",
     "grupo": "HORÍMETROS",
     "obrig": false,
     "min": 0.0,
     "max": 9999999.0
    },
    {
     "col": "J",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "K",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "M",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "P",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "Q",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "R",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "kg",
     "tipo": "num",
     "papel": "rec",
     "grupo": "BARRILHA (kg)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Barrilha",
     "prod_un": "kg"
    },
    {
     "col": "S",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "kg",
     "tipo": "num",
     "papel": "uso",
     "grupo": "BARRILHA (kg)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Barrilha",
     "prod_un": "kg"
    },
    {
     "col": "T",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "V",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "W",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "X",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "Y",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "Z",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false
    }
   ],
   "alteracoes": false,
   "filtrosLentos": 0,
   "zeolita": true,
   "pressurizado": false,
   "unidades": [
    "Filtro de zeólita"
   ],
   "produtos": [
    {
     "nome": "Barrilha",
     "un": "kg",
     "rec": "R",
     "dens": null,
     "uso": "S"
    },
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "T",
     "dens": 1.2,
     "uso": "U"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "V",
     "dens": 1.2,
     "uso": "W"
    },
    {
     "nome": "Ortopolifosfato",
     "un": "L",
     "rec": "X",
     "dens": 1,
     "uso": "Y"
    }
   ]
  },
  {
   "n": 6,
   "nome": "Rio Carvão",
   "nomeFicha": "ETA 6 – Rio Carvão",
   "aba": "ETA6 DIÁRIO",
   "descricao": "2 filtros lentos → calha triangular → desinfecção e fluoretação",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita (obrigatória)",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Calha – lâmina d'água",
     "label_ficha": "Calha – lâmina d'água (OBRIGATÓRIA)",
     "un": "cm",
     "tipo": "num",
     "papel": "calha",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": true,
     "min": 0.0,
     "max": 100.0
    },
    {
     "col": "G",
     "label": "Dosador de cloro",
     "label_ficha": "Dosador de cloro",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "H",
     "label": "Dosador de flúor",
     "label_ficha": "Dosador de flúor",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "I",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "J",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "K",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "M",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "P",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "Q",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "R",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "S",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false
    }
   ],
   "alteracoes": true,
   "filtrosLentos": 2,
   "zeolita": false,
   "pressurizado": false,
   "unidades": [
    "Filtro lento 1",
    "Filtro lento 2"
   ],
   "produtos": [
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "Q",
     "dens": 1.2,
     "uso": "R"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "S",
     "dens": 1.2,
     "uso": "T"
    }
   ]
  },
  {
   "n": 7,
   "nome": "Belvedere",
   "nomeFicha": "ETA 7 – Belvedere",
   "aba": "ETA7 DIÁRIO",
   "descricao": "poço (desinfecção simples) + represa com 2 filtros lentos (recalque) → macromedidor na distribuição",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Horímetro Bomba do poço",
     "label_ficha": "Horímetro Bomba do poço",
     "un": "h (leitura mensal)",
     "tipo": "num",
     "papel": "horimetro",
     "grupo": "HORÍMETROS",
     "obrig": false,
     "min": 0.0,
     "max": 9999999.0,
     "lembrete": "leitura mensal"
    },
    {
     "col": "G",
     "label": "Horímetro Bomba da represa",
     "label_ficha": "Horímetro Bomba da represa",
     "un": "h (leitura mensal)",
     "tipo": "num",
     "papel": "horimetro",
     "grupo": "HORÍMETROS",
     "obrig": false,
     "min": 0.0,
     "max": 9999999.0,
     "lembrete": "leitura mensal"
    },
    {
     "col": "H",
     "label": "Macromedidor da distribuição",
     "label_ficha": "Macromedidor da distribuição",
     "un": "leitura m³",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 999999999.0
    },
    {
     "col": "I",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "J",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "K",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "M",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "P",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "Q",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "R",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "S",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "V",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "W",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false
    }
   ],
   "alteracoes": false,
   "filtrosLentos": 2,
   "zeolita": false,
   "pressurizado": false,
   "unidades": [
    "Filtro lento 1",
    "Filtro lento 2"
   ],
   "produtos": [
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "Q",
     "dens": 1.2,
     "uso": "R"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "S",
     "dens": 1.2,
     "uso": "T"
    },
    {
     "nome": "Ortopolifosfato",
     "un": "L",
     "rec": "U",
     "dens": 1,
     "uso": "V"
    }
   ]
  },
  {
   "n": 8,
   "nome": "Santa Luzia",
   "nomeFicha": "ETA 8 – Santa Luzia",
   "aba": "ETA8 DIÁRIO",
   "descricao": "adução por 2 bombas (horímetro) → macromedidor da adução (tratado) → desinfecção, fluoretação, ortopolifosfato e correção de pH → macromedidor da distribuição",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Horímetro Bomba B-1",
     "label_ficha": "Horímetro Bomba B-1",
     "un": "h",
     "tipo": "num",
     "papel": "horimetro",
     "grupo": "HORÍMETROS",
     "obrig": false,
     "min": 0.0,
     "max": 9999999.0
    },
    {
     "col": "G",
     "label": "Horímetro Bomba B-2",
     "label_ficha": "Horímetro Bomba B-2",
     "un": "h",
     "tipo": "num",
     "papel": "horimetro",
     "grupo": "HORÍMETROS",
     "obrig": false,
     "min": 0.0,
     "max": 9999999.0
    },
    {
     "col": "H",
     "label": "Macromedidor da adução (tratado)",
     "label_ficha": "Macromedidor da adução (tratado)",
     "un": "leitura m³",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 999999999.0
    },
    {
     "col": "I",
     "label": "Macromedidor da distribuição",
     "label_ficha": "Macromedidor da distribuição",
     "un": "m³ (1º e último dia)",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": false,
     "min": 0.0,
     "max": 999999999.0,
     "lembrete": "1º e último dia do mês"
    },
    {
     "col": "J",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "K",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "M",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "P",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "Q",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "R",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "S",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ORTOPOLIFOSFATO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ortopolifosfato",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "SODA (HIDRÓXIDO) (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Soda (hidróxido)",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "SODA (HIDRÓXIDO) (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Soda (hidróxido)",
     "prod_un": "L"
    },
    {
     "col": "V",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "W",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "X",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "Y",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "Z",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false
    }
   ],
   "alteracoes": false,
   "filtrosLentos": 0,
   "zeolita": false,
   "pressurizado": false,
   "unidades": [],
   "produtos": [
    {
     "nome": "Ortopolifosfato",
     "un": "L",
     "rec": "R",
     "dens": 1,
     "uso": "S"
    },
    {
     "nome": "Soda (hidróxido)",
     "un": "L",
     "rec": "T",
     "dens": 1.5,
     "uso": "U"
    },
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "V",
     "dens": 1.2,
     "uso": "W"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "X",
     "dens": 1.2,
     "uso": "Y"
    }
   ]
  },
  {
   "n": 9,
   "nome": "Coxia Rica",
   "nomeFicha": "ETA 9 – Coxia Rica",
   "aba": "ETA9 DIÁRIO",
   "descricao": "poço – bomba de adução (horímetro) → filtro pressurizado com retrolavagem manual (a cada visita) → desinfecção e fluoretação → macromedidor da distribuição",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Horímetro Bomba de adução",
     "label_ficha": "Horímetro Bomba de adução",
     "un": "h",
     "tipo": "num",
     "papel": "horimetro",
     "grupo": "HORÍMETROS",
     "obrig": false,
     "min": 0.0,
     "max": 9999999.0
    },
    {
     "col": "G",
     "label": "Macromedidor da distribuição",
     "label_ficha": "Macromedidor da distribuição",
     "un": "leitura m³",
     "tipo": "num",
     "papel": "macro",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": true,
     "min": 0.0,
     "max": 999999999.0
    },
    {
     "col": "H",
     "label": "Retrolavagem manual",
     "label_ficha": "Retrolavagem manual",
     "un": "min",
     "tipo": "num",
     "papel": "retro",
     "grupo": "FILTRO",
     "obrig": true,
     "min": 0.0,
     "max": 600.0
    },
    {
     "col": "I",
     "label": "Dosador de cloro",
     "label_ficha": "Dosador de cloro",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "J",
     "label": "Dosador de flúor",
     "label_ficha": "Dosador de flúor",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "K",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "L",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "M",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "N",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "P",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "Q",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "R",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "S",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "V",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "W",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false
    }
   ],
   "alteracoes": false,
   "filtrosLentos": 0,
   "zeolita": false,
   "pressurizado": true,
   "unidades": [
    "Filtro pressurizado (Coxia Rica)"
   ],
   "produtos": [
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "S",
     "dens": 1.1,
     "uso": "T"
    },
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "U",
     "dens": 1.2,
     "uso": "V"
    }
   ]
  },
  {
   "n": 10,
   "nome": "Rio América",
   "nomeFicha": "ETA 10 – Rio América",
   "aba": "ETA10 DIÁRIO",
   "descricao": "2 filtros lentos → calha triangular → desinfecção e fluoretação",
   "cols": [
    {
     "col": "D",
     "label": "Hora da visita",
     "label_ficha": "Hora da visita (obrigatória)",
     "un": "hh:mm",
     "tipo": "hora",
     "papel": "hora",
     "grupo": "VISITA",
     "obrig": true
    },
    {
     "col": "E",
     "label": "Servidor",
     "label_ficha": "Servidor",
     "un": null,
     "tipo": "lista",
     "papel": "servidor",
     "grupo": "VISITA",
     "obrig": false
    },
    {
     "col": "F",
     "label": "Calha – lâmina d'água",
     "label_ficha": "Calha – lâmina d'água (OBRIGATÓRIA)",
     "un": "cm",
     "tipo": "num",
     "papel": "calha",
     "grupo": "MEDIÇÃO DE VAZÃO",
     "obrig": true,
     "min": 0.0,
     "max": 100.0
    },
    {
     "col": "G",
     "label": "Dosador de cloro",
     "label_ficha": "Dosador de cloro",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "H",
     "label": "Dosador de flúor",
     "label_ficha": "Dosador de flúor",
     "un": "mL/15 s",
     "tipo": "num",
     "papel": "dosador",
     "grupo": "DOSADORES",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0
    },
    {
     "col": "I",
     "label": "pH",
     "label_ficha": "pH",
     "un": "–",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 14.0
    },
    {
     "col": "J",
     "label": "Cor aparente",
     "label_ficha": "Cor aparente",
     "un": "uH",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "K",
     "label": "Turbidez",
     "label_ficha": "Turbidez",
     "un": "uT",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 1000.0
    },
    {
     "col": "L",
     "label": "Cloro residual livre",
     "label_ficha": "Cloro residual livre",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "M",
     "label": "Flúor",
     "label_ficha": "Flúor",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "N",
     "label": "Alumínio",
     "label_ficha": "Alumínio",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "O",
     "label": "Ferro",
     "label_ficha": "Ferro",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 50.0
    },
    {
     "col": "P",
     "label": "Manganês",
     "label_ficha": "Manganês",
     "un": "mg/L",
     "tipo": "num",
     "papel": "analise",
     "grupo": "ANÁLISES – ÁGUA TRATADA (vão para o controle de qualidade)",
     "obrig": false,
     "min": 0.0,
     "max": 20.0
    },
    {
     "col": "Q",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "R",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "HIPOCLORITO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Hipoclorito",
     "prod_un": "L"
    },
    {
     "col": "S",
     "label": "Recebido na ETA",
     "label_ficha": "Recebido na ETA",
     "un": "L",
     "tipo": "num",
     "papel": "rec",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 99999.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "T",
     "label": "Usado no dia",
     "label_ficha": "Usado no dia",
     "un": "L",
     "tipo": "num",
     "papel": "uso",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false,
     "min": 0.0,
     "max": 2000.0,
     "prod": "Ác. fluossilícico",
     "prod_un": "L"
    },
    {
     "col": "U",
     "label": "Observações",
     "label_ficha": "Observações",
     "un": null,
     "tipo": "texto",
     "papel": "obs",
     "grupo": "ÁC. FLUOSSILÍCICO (L)",
     "obrig": false
    }
   ],
   "alteracoes": true,
   "filtrosLentos": 2,
   "zeolita": false,
   "pressurizado": false,
   "unidades": [
    "Filtro lento 1",
    "Filtro lento 2"
   ],
   "produtos": [
    {
     "nome": "Hipoclorito",
     "un": "L",
     "rec": "Q",
     "dens": 1.2,
     "uso": "R"
    },
    {
     "nome": "Ác. fluossilícico",
     "un": "L",
     "rec": "S",
     "dens": 1.2,
     "uso": "T"
    }
   ]
  }
 ],
 "motivosParada": [
  "Chuva / água bruta turva",
  "Falta de energia",
  "Manutenção / conserto",
  "Limpeza de filtro / reservatório",
  "Falta de água bruta",
  "Outro"
 ],
 "servicosFiltro": [
  "Retirado p/ secagem",
  "Raspagem (limpeza)",
  "Retorno à operação",
  "Recomposição do leito",
  "Troca da zeólita",
  "Retrolavagem manual",
  "Outro"
 ],
 "unidadesFiltro": [
  "Filtro lento 1",
  "Filtro lento 2",
  "Filtro lento 3",
  "Filtro de zeólita",
  "Filtro pressurizado (Coxia Rica)"
 ],
 "equipePadrao": [
  "Leandro Rosa de Almeida",
  "Luis Felipe da Silva da Silveira",
  "Dilnei Bloemer Pereira",
  "Lucas Becker Cancellier",
  "Valdecir A. Amoroso",
  "Saymon Laurindo Campos",
  "Bruno Zanoni Coelho",
  null
 ],
 "linhas": {
  "diarioPrimeira": 9,
  "paradasPrimeira": 8,
  "paradasUltima": 407,
  "filtrosPrimeira": 8,
  "filtrosUltima": 307
 },
 "calhaTabela": [
  [
   3,
   0.22
  ],
  [
   4,
   0.42
  ],
  [
   5,
   0.8
  ],
  [
   6,
   1.24
  ],
  [
   7,
   1.81
  ],
  [
   8,
   2.52
  ],
  [
   9,
   3.39
  ],
  [
   10,
   4.44
  ],
  [
   11,
   5.62
  ],
  [
   12,
   6.98
  ],
  [
   13,
   8.54
  ],
  [
   14,
   10.25
  ],
  [
   15,
   12.19
  ],
  [
   16,
   14.33
  ],
  [
   17,
   16.7
  ],
  [
   18,
   19.2
  ],
  [
   19,
   22
  ],
  [
   20,
   25
  ],
  [
   21,
   28
  ],
  [
   22,
   31.8
  ],
  [
   23,
   35.5
  ],
  [
   24,
   39.5
  ],
  [
   25,
   43.7
  ],
  [
   30,
   69
  ],
  [
   35,
   101.5
  ],
  [
   40,
   141.7
  ],
  [
   45,
   190.1
  ],
  [
   50,
   247.5
  ]
 ]
};
