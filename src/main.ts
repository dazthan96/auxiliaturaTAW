import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true,
    forbidNonWhitelisted:true
  }));
  app.enableCors({
    origin:process.env.CORS_ORIGIN??"http://localhost:5173",
    methods:["GET","POST","PATCH","DELETE"],
    allowedHeaders:["Content-Type","Authorization"]
  })
  const config = new DocumentBuilder()
    .setTitle("Tienda Online API")
    .setDescription("Documentacion de Cliente, Orden, Categoria, Producto y Orden-Producto para la practica TAW-251")
    .setVersion("1.0")
    .addTag("Clientes")
    .addTag("Categorias")
    .addTag("Productos")
    .addTag("Ordenes")
    .addTag("Orden-Productos")
    .build();
  const document = SwaggerModule.createDocument(app, config);
  app.getHttpAdapter().get('/api-json', (req, res) => {
    res.json(document);
  });
  app.use(
    '/docs',
    apiReference({
      url: '/api-json',
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
