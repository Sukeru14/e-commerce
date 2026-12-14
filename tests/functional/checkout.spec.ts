import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'
import User from '#models/user'
import Product from '#models/product'
import CartItem from '#models/cart_item'
import Order from '#models/order'
import ActivationCode from '#models/activation_code'

async function criarCliente() {
  return User.create({
    fullName: 'Cliente Teste',
    email: 'cliente@teste.com',
    password: 'senha12345',
  })
}

async function criarJogo(price = 50) {
  return Product.create({
    name: 'Jogo de Teste',
    price,
    description: 'Descrição do jogo',
    developer: 'Estúdio',
    publisher: 'Editora',
    genre: 'Ação',
  } as any)
}

test.group('Carrinho e checkout', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('cadastro cria o usuário e já faz login', async ({ client, assert }) => {
    const response = await client
      .post('/register')
      .form({
        fullName: 'Nova Pessoa',
        email: 'nova@teste.com',
        password: 'senha12345',
        password_confirmation: 'senha12345',
      })
      .withCsrfToken()
      .redirects(0)

    response.assertStatus(302)
    response.assertHeader('location', '/')
    assert.exists(await User.findBy('email', 'nova@teste.com'))
  })

  test('adiciona ao carrinho e soma a quantidade do mesmo jogo', async ({ client, assert }) => {
    const user = await criarCliente()
    const jogo = await criarJogo()

    for (const quantity of [1, 2]) {
      await client
        .post('/cart')
        .form({ productId: jogo.id, quantity })
        .withCsrfToken()
        .loginAs(user)
        .redirects(0)
    }

    const item = await CartItem.query().where('user_id', user.id).firstOrFail()
    assert.equal(item.quantity, 3)
  })

  test('recusa quantidade negativa ou jogo inexistente', async ({ client, assert }) => {
    const user = await criarCliente()
    const jogo = await criarJogo()

    for (const form of [
      { productId: jogo.id, quantity: -5 },
      { productId: jogo.id, quantity: 0 },
      { productId: 99999, quantity: 1 },
    ]) {
      await client.post('/cart').form(form).withCsrfToken().loginAs(user).redirects(0)
    }

    assert.lengthOf(await CartItem.query().where('user_id', user.id), 0)
  })

  test('checkout cria o pedido, gera um código por unidade e esvazia o carrinho', async ({
    client,
    assert,
  }) => {
    const user = await criarCliente()
    const jogo = await criarJogo(40)
    await CartItem.create({ userId: user.id, productId: jogo.id, quantity: 2 })

    const response = await client.post('/checkout').withCsrfToken().loginAs(user).redirects(0)

    response.assertStatus(302)
    response.assertHeader('location', '/orders')

    const order = await Order.query().where('user_id', user.id).firstOrFail()
    assert.equal(order.total, 80)
    assert.lengthOf(await ActivationCode.query().where('order_id', order.id), 2)
    assert.lengthOf(await CartItem.query().where('user_id', user.id), 0)

    await jogo.refresh()
    assert.equal(jogo.salesCount, 2)
  })

  test('imagem que não está cadastrada devolve 404', async ({ client }) => {
    const response = await client.get('/images/nao-existe.png')
    response.assertStatus(404)
  })
})
