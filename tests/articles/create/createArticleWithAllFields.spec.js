import { ArticlesApi } from '../../../src/api/endpoints/ArticlesApi';
import { test } from '../../_fixtures/fixtures';
import { expect } from '@playwright/test';

test.use({ usersNumber: 1 });

test('Create article with all fields', async ({ 
  userRequests 
}) => {

  const articlesApi = new ArticlesApi(userRequests[0]);

  const articlesData = {
    title: `Test Article ${Date.now()}`,
    description: 'This is a test article',
    body: 'This is the body of the test article',
    tagList: ['test', 'article'],
  };

  const response = await articlesApi.createArticle(articlesData);

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.article.title).toBe(articlesData.title);
  expect(responseBody.article.description).toBe(articlesData.description);
  expect(responseBody.article.body).toBe(articlesData.body);
  expect(responseBody.article.tagList).toEqual(articlesData.tagList);
});
