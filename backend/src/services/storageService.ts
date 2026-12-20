import fs from 'fs';
import path from 'path';

const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

const ensureUploadsDir = () => {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
};

/**
 * Save a buffer to local VPS uploads directory and return its public /uploads/ URL path.
 */
export const uploadToStorage = async (
  buffer: Buffer,
  filename: string,
  _mimeType: string
): Promise<string> => {
  ensureUploadsDir();
  const safeName = path.basename(filename);
  const filePath = path.join(UPLOADS_DIR, safeName);
  await fs.promises.writeFile(filePath, buffer);
  return `/uploads/${safeName}`;
};

/**
 * Delete a file from local uploads directory by its /uploads/ path or URL.
 */
export const deleteFromStorage = async (fileUrl: string): Promise<void> => {
  try {
    if (!fileUrl) return;
    if (fileUrl.startsWith('/uploads/')) {
      const safeName = path.basename(fileUrl);
      const filePath = path.join(UPLOADS_DIR, safeName);
      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
      }
    }
  } catch (err) {
    console.error('deleteFromStorage error:', err);
  }
};

export const getLocalUploadPath = (fileUrl: string): string => {
  return path.join(UPLOADS_DIR, path.basename(fileUrl));
};
