'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('articles', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      url: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      publication_date: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      source: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });

    await queryInterface.addIndex('articles', ['publication_date'], {
      name: 'idx_articles_publication_date',
      comment: 'Index pour optimiser ORDER BY publication_date et WHERE sur date',
    });

    await queryInterface.addIndex('articles', ['title', 'source'], {
      name: 'idx_articles_title_source',
      unique: true,
      comment: 'Index unique pour éviter les doublons d\'articles',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeIndex('articles', 'idx_articles_publication_date');
    await queryInterface.removeIndex('articles', 'idx_articles_title_source');
    
    await queryInterface.dropTable('articles');
  }
};
