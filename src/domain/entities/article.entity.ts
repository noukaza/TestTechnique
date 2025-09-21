export class Article {
  constructor(
    public title: string,
    public source: string,
    public url: string,
    public publication_date?: Date,
    public id?: number,
  ) {}
}
