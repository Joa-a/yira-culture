/* =========================================================
   YIRA CULTURE · Datos del catálogo
   Aquí puedes cambiar precios, textos y lugares.
   ========================================================= */

const YIRA_TEMPORADAS = [0, 1, 2, 4, 5, 6, 8, 9, 10]; // Ene–Mar, May–Jul, Sep–Nov (0 = enero)

const YIRA_DESTINOS = [
  {
    id: "altagracia",
    nombre: "La Altagracia",
    precio: 58,
    portada: "img/alt-cover.jpg",
    lema: "Fe, arte sacro y huellas de la conquista",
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
    ]
  },
  {
    id: "seibo",
    nombre: "El Seibo",
    precio: 53,
    portada: "img/sei-cover.jpg",
    lema: "Historia, sabores y tradiciones seibanas",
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
        foto: "img/sei-palo.jpg",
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
    ]
  },
  {
    id: "santodomingo",
    nombre: "Santo Domingo",
    precio: 72,
    portada: "img/sd-cover.jpg",
    lema: "La primera ciudad colonial de América",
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
    ]
  },
  {
    id: "puertoplata",
    nombre: "Puerto Plata",
    precio: 89,
    portada: "img/pp-cover.jpg",
    lema: "Fortalezas, ámbar y héroes de la Restauración",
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
    ]
  },
  {
    id: "barahona",
    nombre: "Barahona y Pedernales",
    precio: 98,
    portada: "img/bp-cover.jpg",
    lema: "El sur profundo y la piedra azul del Caribe",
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
    ]
  },
  {
    id: "santiago",
    nombre: "Santiago",
    precio: 83,
    portada: "img/st-cover.jpg",
    lema: "Orgullo restaurador y arte del Cibao",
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
    ]
  },
  {
    id: "samana",
    nombre: "Samaná",
    precio: 67,
    portada: "img/sa-cover.jpg",
    lema: "Casas de colores, ballenas y herencia caribeña",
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
    ]
  }
];


/* Fuentes de las fotografías (uso educativo, sin fines comerciales) */
const YIRA_CREDITOS = [
  {
    "foto": "Basílica de Higüey (portada)",
    "fuente": "BasilicadelaAltagracia · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_Catedral_Nuestra_Se%C3%B1ora_de_la_Altagracia.jpg"
  },
  {
    "foto": "Basílica Nuestra Señora de la Altagracia",
    "fuente": "Celiovmota · Wikimedia Commons (CC BY-SA 3.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlicaHig%C3%BCey.jpg"
  },
  {
    "foto": "El Seibo (portada)",
    "fuente": "CristoRey99 · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:El_Seibo_Dominican_Republic.jpg"
  },
  {
    "foto": "Basílica de la Santísima Cruz",
    "fuente": "Seibano17 · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:El_Seibo_Dominican_Republic_church.jpg"
  },
  {
    "foto": "Calle Las Damas, Zona Colonial",
    "fuente": "Desox7x · Wikimedia Commons (CC0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Calle_las_Damas,_Santo_Domingo,_Zona_Colonial.jpg"
  },
  {
    "foto": "Zona Colonial",
    "fuente": "luilui01 (Flickr) · Wikimedia Commons (CC BY 2.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Zona_Colonial_-_Santo_Domingo,_Dominican_Republic.jpg"
  },
  {
    "foto": "Alcázar de Colón",
    "fuente": "Martin Falbisoner · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Santo_Domingo_-_Alcazar_de_Colon_01.JPG"
  },
  {
    "foto": "Ruinas del Monasterio de San Francisco",
    "fuente": "Mariordo (Mario Roberto Durán Ortiz) · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Ruinas_Monasterio_San_Francisco_Ruinas_San_Francisco_CCSD_03_2018_8872.jpg"
  },
  {
    "foto": "Fortaleza de San Felipe (portada)",
    "fuente": "Abrahami · Wikimedia Commons (CC BY-SA 3.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Fortaleza_san_felipe.jpg"
  },
  {
    "foto": "Fortaleza de San Felipe",
    "fuente": "CareAhLine · Wikimedia Commons (CC0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Fortaleza_de_San_Felipe_DR_1.jpg"
  },
  {
    "foto": "Casa Museo Gregorio Luperón",
    "fuente": "Cheposo · Wikimedia Commons (CC BY-SA 3.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Casa_Museo_General_Luper%C3%B3n.jpg"
  },
  {
    "foto": "Barahona (portada)",
    "fuente": "FronterizoRD · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Barahona_Dominican_Republic_Downtown_2.jpg"
  },
  {
    "foto": "Pedernales",
    "fuente": "FronterizoRD · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Pedernales_Dominican_Republic_architecture.jpg"
  },
  {
    "foto": "Monumento a los Héroes (portada)",
    "fuente": "Casualknit (English Wikipedia) · Wikimedia Commons (Dominio público)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Monument_to_the_Heroes_of_the_Restoration1.JPG"
  },
  {
    "foto": "Monumento a los Héroes de la Restauración",
    "fuente": "Phyrexian · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Santiago_de_los_Caballeros_-_Monumento_a_los_H%C3%A9roes_de_la_Restauraci%C3%B3n_0467.jpg"
  },
  {
    "foto": "Centro León",
    "fuente": "Dominican (Wikimedia Commons) · Wikimedia Commons (CC BY-SA 3.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Centro_Leon_Santiago.JPG"
  },
  {
    "foto": "Bahía de Samaná (portada)",
    "fuente": "Danu Widjajanto · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:View_of_Saman%C3%A1_Bay_from_the_top_2.jpg"
  },
  {
    "foto": "La Churcha",
    "fuente": "Balou46 · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:DO-samana-la-churcha.jpg"
  },
  {
    "foto": "Museo de la Ballena",
    "fuente": "Farragutful · Wikimedia Commons (CC BY-SA 3.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Humpback_skeleton,_Saman%C3%A1_02.JPG"
  },
  {
    "foto": "Sánchez",
    "fuente": "Dr. Thomas Liptak · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:S%C3%A1nchez_(Saman%C3%A1)_Iglesia_Nuestra_Se%C3%B1ora_de_Lourdes.jpg"
  },
  {
    "foto": "Casas típicas de Samaná",
    "fuente": "Seibano17 · Wikimedia Commons (CC BY-SA 4.0)",
    "enlace": "https://commons.wikimedia.org/wiki/File:Samana_Dominican_Republic_town_houses.jpg"
  },
  {
    "foto": "Museo de la Altagracia",
    "fuente": "wanderboat.ai",
    "enlace": "https://wanderboat.ai/attractions/dominican-republic/hig%C3%BCey/museo-de-la-altagracia-alejandro-e.-grull%C3%B3n-e./SupPaMqYR8-7bQxkbipgeQ"
  },
  {
    "foto": "Museo Casa Fuerte Ponce de León",
    "fuente": "gustavosilvagarcia.com",
    "enlace": "https://gustavosilvagarcia.com/la-altagracia-e-higuey-en-imagenes"
  },
  {
    "foto": "Monumento de Palo Hincado",
    "fuente": "gustavosilvagarcia.com",
    "enlace": "https://gustavosilvagarcia.com/el-seibo-y-provincia-en-imagenes"
  },
  {
    "foto": "Mabí seibano",
    "fuente": "yalodominicana.blogspot.com",
    "enlace": "https://yalodominicana.blogspot.com/2015/07/mabi-champagne-orgullo-seibano.html"
  },
  {
    "foto": "Plaza Multiuso Eduardo Lima Martínez",
    "fuente": "Listín Diario",
    "enlace": "https://listindiario.com/la-republica/provincias/20260120/plaza-multiusos-cultural-seibo-llevara-nombre-ingeniero-eduardo-martinez-lima_890566.html"
  },
  {
    "foto": "Museo del Ámbar Dominicano",
    "fuente": "visitarepublicadominicana.org",
    "enlace": "https://www.visitarepublicadominicana.org/museo-ambar-dominicano-puerto-plata"
  },
  {
    "foto": "Casa de la Cultura de Puerto Plata",
    "fuente": "La Verdad",
    "enlace": "https://laverdad.com.do/2025/08/22/exposicion-itinerante-sobre-el-monumento-a-los-heroes-llega-a-puerto-plata/"
  },
  {
    "foto": "Arco de Triunfo de Barahona",
    "fuente": "YouTube",
    "enlace": "https://www.youtube.com/watch?v=2gBKQ__rHYo"
  },
  {
    "foto": "Torre del Reloj de Barahona",
    "fuente": "mbabussines2018.blogspot.com",
    "enlace": "https://mbabussines2018.blogspot.com/2019/03/torre-del-reloj-barahona.html"
  },
  {
    "foto": "Museo del Larimar",
    "fuente": "Turismo Global / Listín Diario",
    "enlace": "https://turismoglobal.com/2024/06/21/museo-del-larimar-una-piedra-semi-preciosa-de-republica-dominicana/"
  },
  {
    "foto": "Museo Folklórico Tomás Morel",
    "fuente": "interiorbeautysalon.com",
    "enlace": "https://www.interiorbeautysalon.com/the-warehouse-of-forgotten-objects-offers-memories-wholesale-/-museo-folklrico-don-toms-morel"
  },
  {
    "foto": "Fortaleza San Luis",
    "fuente": "nomadicbackpacker.com",
    "enlace": "https://www.nomadicbackpacker.com/top-sights-in-santiago-de-los-caballeros.html"
  }
];
