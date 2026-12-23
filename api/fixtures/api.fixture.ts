import { test as base, request, APIRequestContext } from '@playwright/test';

type ApiFixtures = {
  apiAutenticada: APIRequestContext;
};

export const test = base.extend<ApiFixtures>({
  apiAutenticada: async ({ baseURL }, use) => {
    const authContext = await request.newContext({ baseURL });
    const loginRes = await authContext.post('/auth/login', {
      data: {
        username: process.env.API_USER || 'emilys',
        password: process.env.API_PASSWORD || 'emilyspass',
      },
    });
    const { accessToken, token } = await loginRes.json();

    const apiContext = await request.newContext({
      baseURL,
      extraHTTPHeaders: {
        Authorization: `Bearer ${accessToken || token}`,
      },
    });

    await use(apiContext);
    await apiContext.dispose();
    await authContext.dispose();
  },
});

export { expect } from '@playwright/test';
