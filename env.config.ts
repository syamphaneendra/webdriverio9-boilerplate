export const env = {
  baseUrl: process.env.BASE_URL || 'https://api.example.com',
  timeout: parseInt(process.env.TIMEOUT || '10000'),
  environment: process.env.ENV || 'dev'
};
