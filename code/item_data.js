const itemData = [
  { id: 1, path: "/cartas_dos_índios_camarões/carta-1.txt", date: 1645, title: "CdIC - Letter 1", dialect: "Pot", tags: ["Cartas dos Índios Camarões", "letters"], },
  { id: 2, path: "/cartas_dos_índios_camarões/carta-2.txt", date: 1645, title: "CdIC - Letter 2", dialect: "Pot", tags: ["Cartas dos Índios Camarões", "letters"], },
  { id: 3, path: "/cartas_dos_índios_camarões/carta-3.txt", date: 1645, title: "CdIC - Letter 3", dialect: "Pot", tags: ["Cartas dos Índios Camarões", "letters"], },
  { id: 4, path: "/cartas_dos_índios_camarões/carta-4.txt", date: 1645, title: "CdIC - Letter 4", dialect: "Pot", tags: ["Cartas dos Índios Camarões", "letters"], },
  { id: 5, path: "/cartas_dos_índios_camarões/carta-5.txt", date: 1645, title: "CdIC - Letter 5", dialect: "Pot", tags: ["Cartas dos Índios Camarões", "letters"], },
  { id: 6, path: "/cartas_dos_índios_camarões/carta-6.txt", date: 1645, title: "CdIC - Letter 6", dialect: "Pot", tags: ["Cartas dos Índios Camarões", "letters"], },
  { id: 7, path: "/orações/oré_rub.txt", date: 1618, title: "Oré Rub", dialect: "na", tags: ["Prayers"], },
  { id: 8, path: "/auto_de_são_lourenço/trecho-1.txt", date: 1587, title: "AdSL - Passage 1", dialect: "Sul", tags: ["Auto de São Lourenço", "José de Anchieta"] },
  { id: 9, path: "método_moderno_3a-ed/lição-1.txt", date: 2005, title: "MMTA - Lesson 1", dialect: Nav, tags: ["Método Moderno de Tupi Antigo", "Eduardo Navarro"], },
  { id: 10, path: "método_moderno_3a-ed/lição-2.txt", date: 2005, title: "MMTA - Lesson 2", dialect: Nav, tags: ["Método Moderno de Tupi Antigo", "Eduardo Navarro"], },
  { id: 11, path: "método_moderno_3a-ed/lição-3.txt", date: 2005, title: "MMTA - Lesson 3", dialect: Nav, tags: ["Método Moderno de Tupi Antigo", "Eduardo Navarro"], },
  { id: 12, path: "método_moderno_3a-ed/lição-4.txt", date: 2005, title: "MMTA - Lesson 4", dialect: Nav, tags: ["Método Moderno de Tupi Antigo", "Eduardo Navarro"], },
  { id: 13, path: "método_moderno_3a-ed/lição-5.txt", date: 2005, title: "MMTA - Lesson 5", dialect: Nav, tags: ["Método Moderno de Tupi Antigo", "Eduardo Navarro"], },
]
const dialectData = [
  { id: "na", name: "Uknown", peoples: ["Uknown"], regions: ["Unkown"], },
  { id: "Pot", name: "Old Potiguara", peoples: ["Potiguara"], regions: ["RN","CE","PB","PE","coast"], },
  { id: "Sul", name: "Southern Tupi", peoples: ["Tamoio", "Southern Tupiniquim"], regions: ["RJ","SP","ES"], },
  { id: "Nav", name: "Navarro's Standard Tupi", peoples: "None", regions: ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"], },
]