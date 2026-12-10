import { ArticlesApi } from '../../../src/api/endpoints/ArticlesApi';
import { test } from '../../_fixtures/fixtures';
import { expect } from '@playwright/test';

test.use({ usersNumber: 1 });

test('Create article with empty body', async ({ 
  userRequests,
}) => {

  const articlesApi = new ArticlesApi(userRequests[0]);

  const articlesData = {
    title: `Test Article ${Date.now()}`,
    description: 'This is a test article',
    body: '',
    tagList: ['test', 'article'],
  };

  const response = await articlesApi.createArticle(articlesData);

  const responseBody = await response.json();

  console.log('Status:', response.status());
  console.log('Response:', responseBody);

  expect(response.status()).toBe(422);

  expect(responseBody.errors.body).toContain("can't be blank");
});
