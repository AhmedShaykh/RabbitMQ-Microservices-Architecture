import { NOTIFICATION_CLIENT, PAYMENT_CLIENT } from "../constants.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { OrdersController } from "./orders.controller.js";
import { getRmqOptions } from "../config/rmq.config.js";
import { ClientsModule } from "@nestjs/microservices";
import { OrdersService } from "./orders.service.js";
import { Module } from "@nestjs/common";

@Module({
    imports: [
        ClientsModule.registerAsync([
            {
                name: PAYMENT_CLIENT,
                imports: [ConfigModule],
                inject: [ConfigService],
                useFactory: (config: ConfigService) => getRmqOptions(
                    config, 
                    "RABBITMQ_PAYMENT_QUEUE", 
                    "payment_queue"
                )
            },
            {
                name: NOTIFICATION_CLIENT,
                imports: [ConfigModule],
                inject: [ConfigService],
                useFactory: (config: ConfigService) => getRmqOptions(
                    config, 
                    "RABBITMQ_NOTIFICATION_QUEUE", 
                    "notification_queue"
                )
            }
        ])
    ],
    controllers: [OrdersController],
    providers: [OrdersService]
})
export class OrdersModule { };