import { MicroserviceOptions } from "@nestjs/microservices";
import { getRmqOptions } from "./config/rmq.config.js";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module.js";
import { NestFactory } from "@nestjs/core";
import { Logger } from "@nestjs/common";

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  app.connectMicroservice<MicroserviceOptions>(
    getRmqOptions(config, "RABBITMQ_PAYMENT_QUEUE", "payment_queue")
  );

  await app.startAllMicroservices();

  Logger.log("Payments Services Is Listening On RabbitMQ (CloudAMQP)");

};

await bootstrap();