import { MicroserviceOptions } from "@nestjs/microservices";
import { getRmqOptions } from "./config/rmq.config.js";
import { AppModule } from "./app.module.js";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { Logger } from "@nestjs/common";

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  app.connectMicroservice<MicroserviceOptions>(
    getRmqOptions(config, "RABBITMQ_ORDER_QUEUE", "order_queue")
  );

  await app.startAllMicroservices();

  Logger.log("Orders Services Is Listening On RabbitMQ (CloudAMQP)");

};

await bootstrap();