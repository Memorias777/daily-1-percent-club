/** Fotos en el almacenamiento privado de la app (documents/photos). */
import { Directory, File, Paths } from 'expo-file-system';

const photosDirectory = () => new Directory(Paths.document, 'photos');

/** Copia la foto temporal del picker a almacenamiento permanente y devuelve su nombre. */
export async function savePhoto(sourceUri: string): Promise<string> {
  const directory = photosDirectory();
  directory.create({ idempotent: true, intermediates: true });

  const extension = /\.(jpe?g|png|heic|webp)$/i.exec(sourceUri)?.[1].toLowerCase() ?? 'jpg';
  const fileName = `${Date.now()}.${extension}`;
  await new File(sourceUri).copy(new File(directory, fileName));
  return fileName;
}

export function photoUri(fileName: string): string {
  return new File(photosDirectory(), fileName).uri;
}

export function deletePhoto(fileName: string): void {
  const file = new File(photosDirectory(), fileName);
  if (file.exists) file.delete();
}

/** Bytes ocupados por las fotos (para Ajustes). */
export function photosSizeInBytes(): number {
  const directory = photosDirectory();
  return directory.exists ? (directory.size ?? 0) : 0;
}
