import { BaseAPI } from '../BaseApi';
import { ROUTES } from '../../constants/apiRoutes';

export class ArticlesApi extends BaseAPI {
  constructor(request) {
    super(request);

    this._headers = {
      'content-type': 'application/json',
    };
  }

  async createArticle(articleData) {
    return await this.step(`Create a new article`, async () => {
      return await this.request.post(ROUTES.articles, {
        data: { article: articleData },
        headers: this._headers,
      });
    });
  }

  async getArticle(slug) {
    return await this.step(`Get article by slug`, async () => {
      return await this.request.get(ROUTES.article(slug)); 
    });
  }
}  