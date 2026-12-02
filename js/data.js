/* =========================================================
   YIRA CULTURE · Datos del catálogo
   Aquí puedes cambiar precios, textos, lugares e itinerarios.
   ========================================================= */

const YIRA_TEMPORADAS = [0, 1, 2, 4, 5, 6, 8, 9, 10]; // Ene–Mar, May–Jul, Sep–Nov (0 = enero)

const YIRA_DESTINOS = [
  {
    id: "altagracia",
    nombre: "La Altagracia",
    precio: 58,
    portada: "img/alt-cover.jpg",
    lema: "Fe, arte sacro y huellas de la conquista",
    duracion: "Día completo",
    descripcion:
      "Un recorrido por el corazón espiritual del este dominicano. Visitaremos el gran santuario de Higüey, dedicado a la patrona del pueblo dominicano, el museo que guarda siglos de devoción a la Virgen de la Altagracia y la casa fortificada donde vivió el conquistador Juan Ponce de León.",
    lugares: [
      {
        nombre: "Basílica Nuestra Señora de la Altagracia",
        foto: "img/alt-basilica.jpg",
        texto:
          "Importante santuario religioso de Higüey, dedicado a la patrona del pueblo dominicano. Destaca por su arquitectura monumental."
      },
      {
        nombre: "Museo de la Altagracia Alejandro E. Grullón",
        foto: "img/alt-museo.jpg",
        texto:
          "Espacio que conserva objetos religiosos, pinturas, joyas y piezas históricas relacionadas con la devoción a la Virgen de la Altagracia."
      },
      {
        nombre: "Museo Casa Fuerte Juan Ponce de León",
        foto: "img/alt-ponce.jpg",
        texto:
          "Antigua residencia fortificada del conquistador Juan Ponce de León. Conserva elementos de la arquitectura colonial española."
      }
    ],
    itinerario: [
      ["7:30 a. m.", "Recogida del grupo y salida hacia Higüey."],
      ["9:00 a. m.", "Basílica Nuestra Señora de la Altagracia: recorrido guiado por el santuario y su arquitectura."],
      ["10:30 a. m.", "Museo de la Altagracia Alejandro E. Grullón: arte sacro, joyas y piezas históricas."],
      ["12:00 m.", "Parada para el almuerzo."],
      ["1:30 p. m.", "Traslado a San Rafael del Yuma."],
      ["2:15 p. m.", "Museo Casa Fuerte Juan Ponce de León: la vida en una residencia colonial fortificada."],
      ["3:30 p. m.", "Regreso al punto de salida."]
    ]
  },
  {
    id: "seibo",
    nombre: "El Seibo",
    precio: 53,
    portada: "img/sei-cover.jpg",
    lema: "Historia, sabores y tradiciones seibanas",
    duracion: "Día completo",
    descripcion:
      "Conoce la provincia que guarda una de las páginas más importantes de la historia dominicana. Un día para recorrer su basílica, el monumento a la Batalla de Palo Hincado, el proceso del tradicional mabí seibano y la plaza donde viven sus tradiciones.",
    lugares: [
      {
        nombre: "Basílica de la Santísima Cruz",
        foto: "img/sei-cruz.jpg",
        texto: "Templo religioso representativo de la fe católica y de la historia de El Seibo."
      },
      {
        nombre: "Monumento de Palo Hincado",
        foto: "img/sei-palo.gif",
        texto:
          "Conmemora la Batalla de Palo Hincado de 1808, un acontecimiento importante de la historia dominicana."
      },
      {
        nombre: "Fábrica del Mabí",
        foto: "img/sei-mabi.jpg",
        texto:
          "Lugar donde se puede conocer la elaboración del tradicional mabí seibano, una bebida característica de la provincia."
      },
      {
        nombre: "Plaza Multiuso Eduardo Lima Martínez",
        foto: "img/sei-plaza.jpg",
        texto:
          "Espacio donde se realizan actividades culturales y tradicionales de El Seibo, entre ellas las corridas de toros, una manifestación de la tradición taurina de la provincia."
      }
    ],
    itinerario: [
      ["7:30 a. m.", "Recogida del grupo y salida hacia Santa Cruz de El Seibo."],
      ["9:00 a. m.", "Basílica de la Santísima Cruz: historia y fe seibana."],
      ["10:15 a. m.", "Monumento de Palo Hincado: la batalla de 1808 contada en su lugar."],
      ["11:30 a. m.", "Fábrica del Mabí: cómo se elabora el mabí seibano."],
      ["12:30 p. m.", "Parada para el almuerzo."],
      ["2:00 p. m.", "Plaza Multiuso Eduardo Lima Martínez: tradiciones culturales y taurinas."],
      ["3:30 p. m.", "Regreso al punto de salida."]
    ]
  },
  {
    id: "santodomingo",
    nombre: "Santo Domingo",
    precio: 72,
    portada: "img/sd-cover.jpg",
    lema: "La primera ciudad colonial de América",
    duracion: "Día completo",
    descripcion:
      "Camina por las calles empedradas de la Ciudad Colonial, Patrimonio de la Humanidad. Entraremos al Alcázar de Colón, residencia de Diego Colón, y visitaremos las ruinas de uno de los primeros monasterios construidos por los españoles en América.",
    lugares: [
      {
        nombre: "Zona Colonial",
        foto: "img/sd-colonial.jpg",
        texto:
          "Centro histórico de Santo Domingo, declarado Patrimonio de la Humanidad. Conserva calles, plazas y edificaciones de la época colonial."
      },
      {
        nombre: "Alcázar de Colón",
        foto: "img/sd-alcazar.jpg",
        texto:
          "Edificación histórica que fue residencia de Diego Colón, hijo de Cristóbal Colón. Actualmente funciona como museo."
      },
      {
        nombre: "Ruinas del Monasterio de San Francisco",
        foto: "img/sd-sanfrancisco.jpg",
        texto:
          "Restos de uno de los primeros monasterios construidos por los españoles en América. Representan parte del patrimonio religioso colonial."
      }
    ],
    itinerario: [
      ["7:00 a. m.", "Recogida del grupo y salida hacia Santo Domingo."],
      ["9:30 a. m.", "Zona Colonial: recorrido a pie por sus calles y plazas."],
      ["11:00 a. m.", "Alcázar de Colón: visita al museo y sus salones."],
      ["12:30 p. m.", "Parada para el almuerzo en la Zona Colonial."],
      ["2:00 p. m.", "Ruinas del Monasterio de San Francisco."],
      ["3:00 p. m.", "Tiempo libre para fotos y compras de artesanía."],
      ["4:00 p. m.", "Regreso al punto de salida."]
    ]
  },
  {
    id: "puertoplata",
    nombre: "Puerto Plata",
    precio: 89,
    portada: "img/pp-cover.jpg",
    lema: "Fortalezas, ámbar y héroes de la Restauración",
    duracion: "Día completo",
    descripcion:
      "La Novia del Atlántico te espera con su fortaleza del siglo XVI, la casa museo de un héroe nacional, el brillo del ámbar dominicano y la vida cultural de su ciudad.",
    lugares: [
      {
        nombre: "Fortaleza de San Felipe",
        foto: "img/pp-felipe.jpg",
        texto:
          "Construcción militar del siglo XVI que protegía la costa de Puerto Plata de ataques de piratas y corsarios."
      },
      {
        nombre: "Casa Museo Gregorio Luperón",
        foto: "img/pp-luperon.jpg",
        texto:
          "Museo dedicado a la vida y trayectoria de Gregorio Luperón, héroe de la Restauración dominicana."
      },
      {
        nombre: "Museo del Ámbar Dominicano",
        foto: "img/pp-ambar.jpg",
        texto: "Exhibe piezas de ámbar dominicano y explica su formación, características e importancia cultural."
      },
      {
        nombre: "Casa de la Cultura",
        foto: "img/pp-cultura.jpg",
        texto:
          "Espacio dedicado a promover las artes, las tradiciones y las manifestaciones culturales de Puerto Plata."
      }
    ],
    itinerario: [
      ["6:00 a. m.", "Recogida del grupo y salida hacia Puerto Plata."],
      ["9:30 a. m.", "Fortaleza de San Felipe: historia militar frente al Atlántico."],
      ["10:45 a. m.", "Casa Museo Gregorio Luperón."],
      ["12:00 m.", "Parada para el almuerzo."],
      ["1:15 p. m.", "Museo del Ámbar Dominicano."],
      ["2:30 p. m.", "Casa de la Cultura: artes y tradiciones puertoplateñas."],
      ["3:30 p. m.", "Regreso al punto de salida."]
    ]
  },
  {
    id: "barahona",
    nombre: "Barahona y Pedernales",
    precio: 98,
    portada: "img/bp-cover.jpg",
    lema: "El sur profundo y la piedra azul del Caribe",
    duracion: "Día completo (salida temprano)",
    descripcion:
      "Una ruta por el suroeste dominicano: los monumentos que dan identidad a Barahona, el larimar, piedra semipreciosa que solo se encuentra en República Dominicana, y el casco urbano de Pedernales, en la frontera sur del país.",
    lugares: [
      {
        nombre: "Arco de Triunfo",
        foto: "img/bp-arco.jpg",
        texto: "Monumento emblemático de Barahona que forma parte de su identidad histórica y urbana."
      },
      {
        nombre: "Torre del Reloj",
        foto: "img/bp-reloj.jpg",
        texto: "Construcción representativa del patrimonio arquitectónico de la zona, vinculada a la historia local."
      },
      {
        nombre: "Museo del Larimar",
        foto: "img/bp-larimar.jpg",
        texto:
          "Espacio dedicado a la historia, características y valor cultural del larimar, piedra semipreciosa característica de República Dominicana."
      },
      {
        nombre: "Centro Histórico de Pedernales",
        foto: "img/bp-pedernales.jpg",
        texto: "Recorrido por el casco urbano para conocer la arquitectura, historia y vida cultural de la comunidad."
      }
    ],
    itinerario: [
      ["5:30 a. m.", "Recogida del grupo y salida hacia Barahona."],
      ["9:00 a. m.", "Arco de Triunfo de Barahona."],
      ["9:45 a. m.", "Torre del Reloj y paseo por el centro."],
      ["10:30 a. m.", "Museo del Larimar."],
      ["12:00 m.", "Parada para el almuerzo."],
      ["1:30 p. m.", "Traslado a Pedernales."],
      ["3:30 p. m.", "Centro Histórico de Pedernales: recorrido por el casco urbano."],
      ["4:30 p. m.", "Regreso al punto de salida."]
    ]
  },
  {
    id: "santiago",
    nombre: "Santiago",
    precio: 83,
    portada: "img/st-cover.jpg",
    lema: "Orgullo restaurador y arte del Cibao",
    duracion: "Día completo",
    descripcion:
      "Santiago de los Caballeros, la ciudad corazón del Cibao. Visitaremos el gran monumento a los héroes de la Restauración, el Centro León, el folclore del Museo Tomás Morel y la histórica Fortaleza San Luis.",
    lugares: [
      {
        nombre: "Monumento a los Héroes de la Restauración",
        foto: "img/st-monumento.jpg",
        texto:
          "Monumento nacional que conmemora a los héroes de la Guerra de la Restauración. Es uno de los principales símbolos de Santiago."
      },
      {
        nombre: "Museo de Arte Folclórico Tomás Morel",
        foto: "img/st-morel.jpg",
        texto:
          "Institución que conserva y exhibe expresiones del folclore dominicano, artesanías y tradiciones populares."
      },
      {
        nombre: "Centro León",
        foto: "img/st-leon.jpg",
        texto:
          "Centro cultural que promueve el arte, la historia y la identidad dominicana mediante exposiciones y actividades educativas."
      },
      {
        nombre: "Fortaleza San Luis",
        foto: "img/st-sanluis.jpg",
        texto:
          "Antigua construcción militar que forma parte del patrimonio histórico de Santiago y conserva elementos de su pasado."
      }
    ],
    itinerario: [
      ["6:30 a. m.", "Recogida del grupo y salida hacia Santiago."],
      ["9:30 a. m.", "Monumento a los Héroes de la Restauración."],
      ["10:45 a. m.", "Centro León: arte, historia e identidad dominicana."],
      ["12:30 p. m.", "Parada para el almuerzo."],
      ["1:45 p. m.", "Museo de Arte Folclórico Tomás Morel."],
      ["2:45 p. m.", "Fortaleza San Luis."],
      ["3:45 p. m.", "Regreso al punto de salida."]
    ]
  },
  {
    id: "samana",
    nombre: "Samaná",
    precio: 67,
    portada: "img/sa-cover.jpg",
    lema: "Casas de colores, ballenas y herencia caribeña",
    duracion: "Día completo",
    descripcion:
      "Una península con identidad propia: la iglesia de madera levantada por inmigrantes del Caribe, el museo dedicado a las ballenas jorobadas que visitan su bahía, el antiguo puerto ferroviario de Sánchez y sus coloridas casas típicas.",
    lugares: [
      {
        nombre: "La Churcha",
        foto: "img/sa-churcha.jpg",
        texto:
          "Iglesia histórica construida por inmigrantes de las islas del Caribe. Se destaca por su arquitectura de madera y su importancia para la historia de Samaná."
      },
      {
        nombre: "Museo de la Ballena",
        foto: "img/sa-ballena.jpg",
        texto:
          "Espacio dedicado a las ballenas jorobadas que visitan la bahía de Samaná cada año. Permite conocer más sobre estos animales y su importancia."
      },
      {
        nombre: "Centro Histórico de Sánchez",
        foto: "img/sa-sanchez.jpg",
        texto:
          "Zona que conserva antiguas construcciones y recuerdos del pasado de Sánchez. Fue un importante puerto y centro ferroviario."
      },
      {
        nombre: "Ruta de las Casas Típicas",
        foto: "img/sa-casas.jpg",
        texto:
          "Recorrido por las viviendas tradicionales de Samaná. Se destacan por sus colores y construcciones de madera, que representan la cultura de la provincia."
      }
    ],
    itinerario: [
      ["6:30 a. m.", "Recogida del grupo y salida hacia Samaná."],
      ["9:00 a. m.", "Centro Histórico de Sánchez: el antiguo puerto y centro ferroviario."],
      ["10:15 a. m.", "La Churcha: historia de la comunidad de inmigrantes caribeños."],
      ["11:00 a. m.", "Museo de la Ballena."],
      ["12:30 p. m.", "Parada para el almuerzo."],
      ["2:00 p. m.", "Ruta de las Casas Típicas."],
      ["3:30 p. m.", "Regreso al punto de salida."]
    ]
  }
];

/* Créditos de las fotografías (Wikimedia Commons) */
const YIRA_CREDITOS = [
  {
    "foto": "Basílica de Higüey",
    "autor": "BasilicadelaAltagracia",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_Catedral_Nuestra_Se%C3%B1ora_de_la_Altagracia.jpg"
  },
  {
    "foto": "Basílica de Higüey",
    "autor": "Celiovmota",
    "licencia": "CC BY-SA 3.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlicaHig%C3%BCey.jpg"
  },
  {
    "foto": "Puertas de la Basílica de Higüey",
    "autor": "Richard Weil",
    "licencia": "CC0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Higuey_Basilica_Doors.jpg"
  },
  {
    "foto": "San Rafael del Yuma",
    "autor": "Максим Улитин",
    "licencia": "CC BY 3.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:San_Rafael_del_Yuma,_Dominican_Republic_-_panoramio_(3).jpg"
  },
  {
    "foto": "El Seibo",
    "autor": "CristoRey99",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:El_Seibo_Dominican_Republic.jpg"
  },
  {
    "foto": "Iglesia de El Seibo",
    "autor": "Seibano17",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:El_Seibo_Dominican_Republic_church.jpg"
  },
  {
    "foto": "Monumento de Palo Hincado",
    "autor": "M@verick (Wikimedia Commons)",
    "licencia": "Dominio público",
    "enlace": "https://commons.wikimedia.org/wiki/File:Palo_Hincado_monument.gif"
  },
  {
    "foto": "Calle de El Seibo",
    "autor": "CristoRey99",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:El_Seibo_Dominican_Republic_4.jpg"
  },
  {
    "foto": "Centro de El Seibo",
    "autor": "CristoRey99",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:El_Seibo_Dominican_Republic_2.jpg"
  },
  {
    "foto": "Calle Las Damas, Zona Colonial",
    "autor": "Desox7x",
    "licencia": "CC0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Calle_las_Damas,_Santo_Domingo,_Zona_Colonial.jpg"
  },
  {
    "foto": "Zona Colonial",
    "autor": "luilui01 (Flickr)",
    "licencia": "CC BY 2.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Zona_Colonial_-_Santo_Domingo,_Dominican_Republic.jpg"
  },
  {
    "foto": "Alcázar de Colón",
    "autor": "Martin Falbisoner",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Santo_Domingo_-_Alcazar_de_Colon_01.JPG"
  },
  {
    "foto": "Ruinas de San Francisco",
    "autor": "Mariordo (Mario Roberto Durán Ortiz)",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Ruinas_Monasterio_San_Francisco_Ruinas_San_Francisco_CCSD_03_2018_8872.jpg"
  },
  {
    "foto": "Fortaleza de San Felipe",
    "autor": "Abrahami",
    "licencia": "CC BY-SA 3.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Fortaleza_san_felipe.jpg"
  },
  {
    "foto": "Fortaleza de San Felipe",
    "autor": "CareAhLine",
    "licencia": "CC0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Fortaleza_de_San_Felipe_DR_1.jpg"
  },
  {
    "foto": "Casa Museo Gregorio Luperón",
    "autor": "Cheposo",
    "licencia": "CC BY-SA 3.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Casa_Museo_General_Luper%C3%B3n.jpg"
  },
  {
    "foto": "Ámbar dominicano",
    "autor": "Amber Bugs",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Dominican-Amber-stingless-bee-2.jpg"
  },
  {
    "foto": "Arquitectura de Puerto Plata",
    "autor": "scubabix (Flickr)",
    "licencia": "CC BY 2.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Puerto_Plata_Dominican_Republic_Town_Architecture.jpg"
  },
  {
    "foto": "Centro de Barahona",
    "autor": "FronterizoRD",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Barahona_Dominican_Republic_Downtown_2.jpg"
  },
  {
    "foto": "Centro de Barahona",
    "autor": "FronterizoRD",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Barahona_Dominican_Republic_Downtown.jpg"
  },
  {
    "foto": "Barahona",
    "autor": "FronterizoRD",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Barahona_Dominican_Republic_Town.jpg"
  },
  {
    "foto": "Larimar",
    "autor": "Vassil (Wikimedia Commons)",
    "licencia": "Dominio público",
    "enlace": "https://commons.wikimedia.org/wiki/File:Larimar.jpg"
  },
  {
    "foto": "Pedernales",
    "autor": "FronterizoRD",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Pedernales_Dominican_Republic_architecture.jpg"
  },
  {
    "foto": "Monumento a los Héroes de la Restauración",
    "autor": "Casualknit (English Wikipedia)",
    "licencia": "Dominio público",
    "enlace": "https://commons.wikimedia.org/wiki/File:Monument_to_the_Heroes_of_the_Restoration1.JPG"
  },
  {
    "foto": "Monumento a los Héroes de la Restauración",
    "autor": "Phyrexian",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Santiago_de_los_Caballeros_-_Monumento_a_los_H%C3%A9roes_de_la_Restauraci%C3%B3n_0467.jpg"
  },
  {
    "foto": "Careta de carnaval dominicano",
    "autor": "Vegano1988",
    "licencia": "CC0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Dominican_Republic_Carnival_Mask_La_Vega.jpg"
  },
  {
    "foto": "Centro León",
    "autor": "Dominican (Wikimedia Commons)",
    "licencia": "CC BY-SA 3.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Centro_Leon_Santiago.JPG"
  },
  {
    "foto": "Fortaleza San Luis",
    "autor": "Cheposo",
    "licencia": "CC BY-SA 3.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Fortaleza_San_Luis_(Santiago,_Republica_Dominicana).jpg"
  },
  {
    "foto": "Bahía de Samaná",
    "autor": "Danu Widjajanto",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:View_of_Saman%C3%A1_Bay_from_the_top_2.jpg"
  },
  {
    "foto": "La Churcha",
    "autor": "Balou46",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:DO-samana-la-churcha.jpg"
  },
  {
    "foto": "Esqueleto de ballena jorobada, Samaná",
    "autor": "Farragutful",
    "licencia": "CC BY-SA 3.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Humpback_skeleton,_Saman%C3%A1_02.JPG"
  },
  {
    "foto": "Sánchez, Samaná",
    "autor": "Dr. Thomas Liptak",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:S%C3%A1nchez_(Saman%C3%A1)_Iglesia_Nuestra_Se%C3%B1ora_de_Lourdes.jpg"
  },
  {
    "foto": "Casas de Samaná",
    "autor": "Seibano17",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Samana_Dominican_Republic_town_houses.jpg"
  }
];
