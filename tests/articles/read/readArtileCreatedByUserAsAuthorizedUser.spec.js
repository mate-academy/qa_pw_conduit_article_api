import { ArticlesApi } from '../../../src/api/endpoints/ArticlesApi';
import { test } from '../../_fixtures/fixtures';
import { expect } from '@playwright/test';

test.use({ usersNumber: 2});

test('Read article created by user1 as authorized user2', async ({ 
  userRequests,
}) => {
  const user1ArticlesApi = new ArticlesApi(userRequests[0]);
  const user2ArticlesApi = new ArticlesApi(userRequests[1]);

  const articlesData = {
    title: `Test Article ${Date.now()}`,
    description: 'This is a test article',
    body: 'This is the body of the test article',
    tagList: ['test', 'article'],
  };

  const createResponse = await user1ArticlesApi.createArticle(articlesData);
  expect(createResponse.status()).toBe(200);

  const createResponseBody = await createResponse.json();
  const createdArticleSlug = createResponseBody.article.slug;

  const readResponse = await user2ArticlesApi.getArticle(createdArticleSlug);
  expect(readResponse.status()).toBe(200);

  const readResponseBody = await readResponse.json();
  expect(readResponseBody.article.title).toBe(articlesData.title);
  expect(readResponseBody.article.description).toBe(articlesData.description);
  expect(readResponseBody.article.body).toBe(articlesData.body);
  expect(readResponseBody.article.tagList).toEqual(articlesData.tagList);
});
