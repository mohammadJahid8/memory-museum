import { cloudinary } from '../config/cloudinary.js';
import { env } from '../config/env.js';

function uploadBuffer(file) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: env.cloudinary.folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(file.buffer);
  });
}

export function uploadImage(file) {
  return uploadBuffer(file);
}

export function uploadImages(files = []) {
  return Promise.all(files.map(uploadBuffer));
}
