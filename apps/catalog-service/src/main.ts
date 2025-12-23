import { NestFactory } from '@nestjs/core';
import { CatalogServiceModule } from './catalog-service.module';

async function bootstrap() {
  const app = await NestFactory.create(CatalogServiceModule);
  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log(`Catalog service listening on ${port}`);
}
bootstrap();
