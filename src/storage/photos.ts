/** Fotos en el almacenamiento privado de la app (documents/photos). Solo móvil. */
import { Directory, File, Paths } from 'expo-file-system';

const photosDirectory = () => new Directory(Paths.document, 'photos');

/** Copia la foto temporal del picker a almacenamiento permanente y devuelve su nombre. */
export async function save(sourceUri: string): Promise<string> {
  const directory = photosDirectory();
  directory.create({ idempotent: true, intermediates: true });

  const extension = /\.(jpe?g|png|heic|webp)$/i.exec(sourceUri)?.[1].toLowerCase() ?? 'jpg';
  const fileName = `${Date.now()}.${extension}`;
  await new File(sourceUri).copy(new File(directory, fileName));
  return fileName;
}

export function uri(fileName: string): string {
  return new File(photosDirectory(), fileName).uri;
}

export function remove(fileName: string): void {
  const file = new File(photosDirectory(), fileName);
  if (file.exists) file.delete();
}

export function removeAll(): void {
  const directory = photosDirectory();
  if (directory.exists) directory.delete();
}

export function sizeInBytes(): number {
  const directory = photosDirectory();
  return directory.exists ? (directory.size ?? 0) : 0;
}
