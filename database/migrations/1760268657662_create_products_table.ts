import { BaseSchema } from '@adonisjs/lucid/schema'

export default class Products extends BaseSchema {
  protected tableName = 'products'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id') // primary key auto increment
      table.string('image') // URL atau nama file image
      table.string('title_Product').notNullable() // nama produk
      table.text('description').notNullable() // deskripsi produk
      table.integer('price').notNullable() // harga produk
      table.timestamps(true) // created_at & updated_at otomatis
    })
  }

  public async down() {
    this.schema.dropTable(this.tableName)
  }
}
