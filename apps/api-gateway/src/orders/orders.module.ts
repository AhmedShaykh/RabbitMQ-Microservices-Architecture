import { ClientsModule, Transport } from "@nestjs/microservices";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { OrdersController } from "./orders.controller.js";
import { ORDER_SERVICE_RABBITMQ } from "../constants.js";
import { OrdersService } from "./orders.service.js";
import { Module } from "@nestjs/common";

@Module({
    imports: [
        ClientsModule.registerAsync([
            {
                name: ORDER_SERVICE_RABBITMQ,
                imports: [ConfigModule],
                inject: [ConfigService],
                useFactory: (config: ConfigService) => ({
                    transport: Transport.RMQ,
                    options: {
                        urls: [config.getOrThrow<string>("RABBITMQ_URL")],
                        queue: config.get<string>("RABBITMQ_ORDER_QUEUE") ?? "order_queue",
                        queueOptions: { durable: true }
                    }
                })
            }
        ])
    ],
    controllers: [OrdersController],
    providers: [OrdersService]
})
export class OrdersModule { };