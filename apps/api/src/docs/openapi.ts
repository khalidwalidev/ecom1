export const openApiSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Ecom1 API',
    version: '0.1.0',
    description: 'API documentation for the e-commerce platform'
  },
  servers: [{ url: '/api' }],
  paths: {
    '/checkout/session': {
      post: {
        summary: 'Create checkout session',
        responses: {
          200: { description: 'Checkout session created' }
        }
      }
    }
  }
};
