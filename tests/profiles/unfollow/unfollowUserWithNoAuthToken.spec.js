import { ProfilesApi } from '../../../src/api/endpoints/ProfilesApi';
import { test } from '../../_fixtures/fixtures';
import { request as apiRequest } from '@playwright/test';

test.use({ usersNumber: 1 });

test(`Unfollow profile for user with no auth token`, async ({
  registeredUsers,
}) => {

  const emptyTokenRequest = await apiRequest.newContext({
      baseURL: 'https://conduit.mate.academy',
      extraHTTPHeaders: {
        authorization: 'Token ',
      },
    });

  try {
    const profilesApi = new ProfilesApi(emptyTokenRequest);

    const response = await profilesApi.unfollowProfile(
      registeredUsers[0].username
    );

    await profilesApi.assertUnauthorizedResponseCode(response);
  } finally {
    await emptyTokenRequest.dispose();
  }
});