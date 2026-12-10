import { ArticlesApi } from '../../../src/api/endpoints/ArticlesApi';
import { test } from '../../_fixtures/fixtures';
import { expect } from '@playwright/test';

test.use({ usersNumber: 1 });

test('Create article with empty title', async ({ 
  userRequests,
}) => {

  const articlesApi = new ArticlesApi(userRequests[0]);

  const articlesData = {
    title: '',
    description: 'This is a test article',
    body: 'This is the body of the test article',
    tagList: ['test', 'article'],
  };

  const response = await articlesApi.createArticle(articlesData);

 const responseBody = await response.json();

  console.log('Status:', response.status());
  console.log('Response:', responseBody);

  expect(response.status()).toBe(422);
  expect(responseBody.errors.title).toContain("can't be blank");
});
