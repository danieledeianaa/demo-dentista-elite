export const schemaTypes = [
  // 1. Documento per le info generali dello studio
  {
    name: 'studio',
    type: 'document',
    title: 'Dati Studio',
    fields: [
      { name: 'nome', type: 'string', title: 'Nome dello Studio' },
      { name: 'indirizzo', type: 'string', title: 'Indirizzo Clinica' },
      { name: 'telefono', type: 'string', title: 'Numero di Telefono' },
      { name: 'immagineHero', type: 'image', title: 'Foto Principale Studio', options: { hotspot: true } }
    ]
  },
  // 2. Documento per i singoli servizi (Sbiancamento, ecc.)
  {
    name: 'servizio',
    type: 'document',
    title: 'Servizi Offerti',
    fields: [
      { name: 'titolo', type: 'string', title: 'Nome Servizio' },
      { name: 'descrizione', type: 'text', title: 'Descrizione Breve' },
      { name: 'prezzo', type: 'string', title: 'Prezzo (es. da 50€)' },
      { name: 'icona', type: 'string', title: 'Emoji Icona (es. 🦷)' }
    ]
  },
    {
    name: 'testimonianza',
    type: 'document',
    title: 'Recensioni Pazienti',
    fields: [
      { name: 'nome', type: 'string', title: 'Nome Paziente' },
      { name: 'testo', type: 'text', title: 'Recensione' },
      { name: 'stelle', type: 'number', title: 'Stelle (1-5)' }
    ]
  }
]
