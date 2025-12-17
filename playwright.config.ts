import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './api-tests/tests',
    workers: 2,
    use: {
        baseURL: 'https://restful-booker.herokuapp.com',
    }
});