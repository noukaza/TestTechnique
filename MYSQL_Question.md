# Optimisation MySQL - Articles des 7 derniers jours

## Question 3 : Optimisation MySQL

### La requête

```sql

SELECT id, title, url, publication_date, source, created_at, updated_at

FROM articles

WHERE publication_date >= DATE_SUB(NOW(), INTERVAL 7  DAY)

ORDER BY publication_date DESC;

```

### L'index à créer

```sql

CREATE  INDEX  idx_articles_publication_date  ON articles(publication_date);

```

### Pourquoi ça marche

- **Avant** : MySQL lit toute la table puis trie → lent

- **Après** : MySQL va directement aux bonnes dates et c'est déjà trié → rapide

### Gain de performance

- **recherche plus rapide**

- **Inconvénient** : plus d'espace disque (négligeable)
