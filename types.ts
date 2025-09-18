export enum Mode {
  CREATE_IMAGE = 'create_image',
  EDIT_IMAGE = 'edit_image',
}

export enum Quality {
  HD = 'HD',
  FourK = '4K',
  EightK = '8K',
}

export interface ImageFile {
  file: File;
  base64: string;
}

export interface ImageState {
  model: ImageFile | null;
  products: ImageFile[];
  background: ImageFile | null;
}
