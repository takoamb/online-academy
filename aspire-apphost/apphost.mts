import { createBuilder } from './.aspire/modules/aspire.mjs';

const builder = await createBuilder();

await builder.addJavaScriptApp('web', '..', { runScriptName: 'dev' })
  .withNpm({ install: false })
  .withHttpEndpoint({ port: 4173, env: 'PORT' })
  .withHttpHealthCheck({ path: '/' });

await builder.build().run();
