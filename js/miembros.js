/* Datos de los miembros.
   categoria: investigadores, posdoctorantes, maestria o licenciatura
   foto: archivo en img/miembros/ (vacio = silueta)
   cv: archivo en cv/ (vacio = sin CV)
   orcid: solo el numero (vacio = no se muestra)
   soloNombre: true = sin foto ni modal, programa se muestra abajo del nombre */

const MIEMBROS = [
    {
        id: "hugo-tiznado",
        categoria: "investigadores",
        nombre: "Dr. Hugo J. Tiznado Vázquez",
        cargo: "Investigador Titular B de T.C., Centro de Nanociencias y Nanotecnología, UNAM",
        orcid: "0000-0002-4068-1889",
        correo: "tiznado@ens.cnyn.unam.mx",
        foto: "",
        cv: "cv-hugo-tiznado.pdf"
    },
    {
        id: "jonathan-guerrero",
        categoria: "investigadores",
        nombre: "Dr. Jonathan Guerrero Sánchez",
        cargo: "Investigador Titular B de T.C., Departamento de Modelación de Nanomateriales, CNyN-UNAM",
        orcid: "0000-0003-1457-9677",
        correo: "guerrero@ens.cnyn.unam.mx",
        foto: "",
        cv: "cv-jonathan-guerrero.pdf"
    },
    {
        id: "sergio-aguila",
        categoria: "investigadores",
        nombre: "Dr. Sergio Andrés Águila Puentes",
        cargo: "Investigador Titular B de T.C., Centro de Nanociencias y Nanotecnología, UNAM",
        orcid: "0000-0002-8497-2821",
        correo: "aguila@ens.cnyn.unam.mx",
        foto: "sergio-aguila.jpg",
        cv: "cv-sergio-aguila.pdf"
    },
    {
        id: "rodrigo-ponce",
        categoria: "investigadores",
        nombre: "Dr. Rodrigo Ponce Pérez",
        cargo: "Investigador Asociado C de T.C., Centro de Nanociencias y Nanotecnología, UNAM",
        orcid: "0000-0002-6726-1569",
        correo: "rponce@ens.cnyn.unam.mx",
        foto: "",
        cv: "cv-rodrigo-ponce.pdf"
    },
    {
        id: "david-dominguez",
        categoria: "investigadores",
        nombre: "Dr. David Alejandro Domínguez Vargas",
        cargo: "Técnico Académico Titular B, Centro de Nanociencias y Nanotecnología, UNAM",
        orcid: "",
        correo: "david@ens.cnyn.unam.mx",
        foto: "",
        cv: "cv-david-dominguez.pdf"
    },
    {
        id: "pedro-piza",
        categoria: "investigadores",
        nombre: "Dr. Pedro Piza Ruiz",
        cargo: "Técnico Titular C, Centro de Investigación en Materiales Avanzados (CIMAV)",
        orcid: "0000-0002-3190-696X",
        correo: "pedro_piza@yahoo.com",
        foto: "pedro-piza.jpg",
        cv: "cv-pedro-piza.pdf"
    },
    {
        id: "humberto-lobato",
        categoria: "investigadores",
        nombre: "Dr. Humberto Lobato Morales",
        cargo: "Investigador Titular, Departamento de Electrónica y Telecomunicaciones, CICESE",
        orcid: "",
        correo: "hlobato@cicese.edu.mx",
        foto: "humberto-lobato.jpg",
        cv: "cv-humberto-lobato.pdf"
    },
    {
        id: "camilo-velez",
        categoria: "investigadores",
        nombre: "Dr. Camilo Vélez Cuervo",
        cargo: "Assistant Professor, Department of Mechanical and Aerospace Engineering, University of California, Irvine",
        orcid: "",
        correo: "cvelezcu@uci.edu",
        foto: "",
        cv: "cv-camilo-velez.pdf"
    },

    /* estudiantes */
    { id: "enrique-adrian-lozano", categoria: "posdoctorantes", nombre: "Enrique Adrián Lozano",
      programa: "Posgrado en Electrónica y Telecomunicaciones – CICESE", soloNombre: true },
    { id: "gisselle-perla-soto", categoria: "maestria", nombre: "Gisselle Perla Soto",
      programa: "Maestría en Nanociencias – CNyN – CICESE", soloNombre: true },
    { id: "alexhandra-piedrahita", categoria: "maestria", nombre: "Alexhandra Piedrahita",
      programa: "Maestría en Ciencias Agrobiotecnológicas en Zonas Áridas – UABC", soloNombre: true },
    { id: "ximena-leon", categoria: "licenciatura", nombre: "Ximena Leon",
      programa: "Licenciatura en Nanotecnología – CNyN – UNAM", soloNombre: true },
    { id: "ximena-baldenebro", categoria: "licenciatura", nombre: "Ximena Baldenebro",
      programa: "Licenciatura en Ingeniería en Nanotecnología – UABC", soloNombre: true },
    { id: "fatima-rocio-lopez", categoria: "licenciatura", nombre: "Fátima Rocio López",
      programa: "Licenciatura en Ingeniería en Nanotecnología – UABC", soloNombre: true }
];
