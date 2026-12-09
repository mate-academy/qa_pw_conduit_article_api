import { ArticlesApi } from '../../../src/api/endpoints/ArticlesApi';
import { test } from '../../_fixtures/fixtures';
import { expect } from '@playwright/test';

test.use({ usersNumber: 1 });

test('Read existing article by unauthorized user', async ({ 
  request,
  userRequests,
}) => {

  const authorizedArticlesApi = new ArticlesApi(userRequests[0]);
  const unauthorizedArticlesApi = new ArticlesApi(request);

  const articlesData = {
    title: `Test Article ${Date.now()}`,
    description: 'This is a test article',
    body: 'This is the body of the test article',
    tagList: ['test', 'article'],
  };

  const createResponse = await authorizedArticlesApi
  .createArticle(articlesData);
  await authorizedArticlesApi.assertSuccessResponseCode(createResponse);

  const createdArticle = await createResponse.json();
  const articleSlug = createdArticle.article.slug;

  const readResponse = await unauthorizedArticlesApi.getArticle(articleSlug);
  await unauthorizedArticlesApi.assertSuccessResponseCode(readResponse);

  const readArticle = await readResponse.json();
  expect(readArticle.article.title).toBe(articlesData.title);
  expect(readArticle.article.description).toBe(articlesData.description);
  expect(readArticle.article.body).toBe(articlesData.body);
  expect(readArticle.article.tagList).toEqual(articlesData.tagList);
});
