import { mkdirSync } from 'node:fs'
import app from '@adonisjs/core/services/app'
import { defineConfig } from '@adonisjs/lucid'

// O SQLite não cria a pasta sozinho: sem isso a primeira migração falha num clone novo
mkdirSync(app.tmpPath(), { recursive: true })

const dbConfig = defineConfig({
  connection: 'sqlite',
  connections: {
    sqlite: {
      client: 'better-sqlite3',
      connection: {
        // Testes usam outro arquivo para não apagar o banco de desenvolvimento
        filename: app.tmpPath(app.inTest ? 'db.test.sqlite3' : 'db.sqlite3'),
      },
      useNullAsDefault: true,
      migrations: {
        naturalSort: true,
        paths: ['database/migrations'],
      },
    },
  },
})

export default dbConfig
