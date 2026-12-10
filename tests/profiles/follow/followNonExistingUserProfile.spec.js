import { ProfilesApi } from '../../../src/api/endpoints/ProfilesApi';
import { test } from '../../_fixtures/fixtures';

test.use({ usersNumber: 1 });

test(`Follow profile for non-existing user`, async ({ 
  userRequests,
}) => {

  const profilesApi = new ProfilesApi(userRequests[0]);

  const response = await profilesApi.followProfile(
    `non-existing-user-${Date.now()}`
  );

  await profilesApi.assertNotFoundResponseCode(response);
});
