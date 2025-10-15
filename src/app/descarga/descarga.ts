import { Component } from '@angular/core';

@Component({
  selector: 'app-descarga',
  templateUrl: './descarga.html',
  styleUrls: ['./descarga.scss']
})
export class DescargaComponent {

  iniciarDescarga() {
    console.log('Procesando pago...');

    setTimeout(() => {
      console.log('Pago exitoso. Iniciando descarga...');
      this.descargarArchivo();
    }, 2000);
  }

  descargarArchivo() {
    const rutaDelArchivo = 'assets/mi-programa.rar'; 
    const nombreParaGuardar = 'mi-programa-descargado.rar';

    const enlace = document.createElement('a');
    enlace.href = rutaDelArchivo;
    enlace.download = nombreParaGuardar;

    document.body.appendChild(enlace);
    enlace.click();

    document.body.removeChild(enlace);
  }
}