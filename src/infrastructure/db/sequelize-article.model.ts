import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'articles',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      name: 'idx_articles_publication_date',
      fields: ['publication_date'],
    },
    {
      name: 'idx_articles_title_source',
      unique: true,
      fields: ['title', 'source'],
    },
  ],
})
export class ArticleModel extends Model<ArticleModel> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(500),
    allowNull: false,
    comment: "Titre de l'article",
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
    comment: "Lien vers l'article original",
  })
  declare url: string;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    comment: "Date de publication de l'article",
  })
  declare publication_date?: Date;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
    comment: "Nom du site d'actualité source",
  })
  declare source: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  declare created_at: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  declare updated_at: Date;
}
