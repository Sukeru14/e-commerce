import vine from '@vinejs/vine'

export const addToCartValidator = vine.compile(
  vine.object({
    productId: vine
      .number()
      .withoutDecimals()
      .exists(async (db, value) => {
        return !!(await db.from('products').where('id', value).first())
      }),
    quantity: vine.number().withoutDecimals().min(1).max(10).optional(),
  })
)
