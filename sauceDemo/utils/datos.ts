import * as fs from 'fs';
import * as path from 'path';

// Lee un archivo JSON de la carpeta sauceDemo/data, sin importar desde dónde se ejecute el test
export function leerJson(archivo: string) {
  return JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', archivo), 'utf-8'));
}
