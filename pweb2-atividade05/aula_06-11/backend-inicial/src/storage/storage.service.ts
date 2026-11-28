import { InternalServerErrorException, Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';
import { basename } from 'path';

@Injectable()
export class StorageService {
  async enviar(arquivo: Express.Multer.File): Promise<string> {
    const url = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_KEY;
    const bucket = process.env.SUPABASE_BUCKET;

    if (!url || !serviceKey || !bucket) {
      throw new InternalServerErrorException(
        'SUPABASE_URL, SUPABASE_SERVICE_KEY e SUPABASE_BUCKET devem estar configurados',
      );
    }

    const supabase = createClient(url, serviceKey);
    const caminho = `tarefas/${randomUUID()}-${basename(
      arquivo.originalname.replace(/\\/g, '/'),
    )}`;
    const { error } = await supabase.storage
      .from(bucket)
      .upload(caminho, arquivo.buffer, { contentType: arquivo.mimetype });

    if (error) {
      throw new InternalServerErrorException(error.message);
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(caminho);
    return data.publicUrl;
  }
}
