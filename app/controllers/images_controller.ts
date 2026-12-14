import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'

import Image from '#models/image'

export default class ImagesController {
  public async show({ params, response }: HttpContext) {
    // Só serve arquivos que estão cadastrados no banco
    const image = await Image.findBy('name', params.name)
    if (!image) {
      return response.notFound('Imagem não encontrada')
    }

    return response.download(app.makePath('tmp/uploads', image.name))
  }
}
