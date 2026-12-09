import { ProfilesApi } from '../../../src/api/endpoints/ProfilesApi';
import { test } from '../../_fixtures/fixtures';

test.use({ usersNumber: 1 });

test(`Unfollow profile for non-existing user`, async ({ 
  userRequests,
}) => {
  const userRequest = userRequests[0];
  const profilesApi = new ProfilesApi(userRequest);

  const response = await profilesApi.unfollowProfile(
    `non-existing-user-${Date.now()}`
  );

  await profilesApi.assertNotFoundResponseCode(response);
});
