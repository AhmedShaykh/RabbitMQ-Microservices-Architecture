import { PaymentsController } from "./payments.controller.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { PaymentsService } from "./payments.service.js";
import { getRmqOptions } from "../config/rmq.config.js";
import { NOTIFICATION_CLIENT } from "../constants.js";
import { ClientsModule } from "@nestjs/microservices";
import { Module } from "@nestjs/common";

@Module({
    imports: [
        ClientsModule.registerAsync([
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
    controllers: [PaymentsController],
    providers: [PaymentsService]
})
export class PaymentsModule { };