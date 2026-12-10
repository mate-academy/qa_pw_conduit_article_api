import { ArticlesApi } from '../../../src/api/endpoints/ArticlesApi';
import { test } from '../../_fixtures/fixtures';
import { expect } from '@playwright/test';

test('Create article by unauthorized user', async ({
  request,
}) => {

  const articlesData = {
    title: `Test Article ${Date.now()}`,
    description: 'This is a test article',
    body: 'This is the body of the test article',
    tagList: ['test', 'article'],
  };

  const articlesApi = new ArticlesApi(request);

  const response = await articlesApi.createArticle(articlesData);

  expect(response.status()).toBe(401);

});