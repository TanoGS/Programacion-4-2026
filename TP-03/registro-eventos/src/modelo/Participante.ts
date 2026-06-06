export class Participante {
  id: number;
  nombre: string;
  email: string;
  edad: number;
  pais: string;
  modalidad: string;
  tecnologias: string[];
  nivel: string;
  aceptaTerminos: boolean;

  // El constructor nos permite usar "new Participante(...)"
  constructor(
    nombre: string, 
    email: string, 
    edad: number, 
    pais: string, 
    modalidad: string, 
    tecnologias: string[], 
    nivel: string, 
    aceptaTerminos: boolean
  ) {
    this.id = Date.now(); // Generamos el ID automáticamente al instanciar
    this.nombre = nombre;
    this.email = email;
    this.edad = edad;
    this.pais = pais;
    this.modalidad = modalidad;
    this.tecnologias = tecnologias;
    this.nivel = nivel;
    this.aceptaTerminos = aceptaTerminos;
  }
}