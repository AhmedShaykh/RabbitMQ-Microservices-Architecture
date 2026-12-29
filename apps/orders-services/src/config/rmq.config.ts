import { RmqOptions, Transport } from "@nestjs/microservices";
import { ConfigService } from "@nestjs/config";

export const getRmqOptions = (
    config: ConfigService,
    queueEnvKey: string,
    defaultQueue: string
): RmqOptions => ({
    transport: Transport.RMQ,
    options: {
        urls: [config.getOrThrow<string>("RABBITMQ_URL")],
        queue: config.get<string>(queueEnvKey) ?? defaultQueue,
        queueOptions: { durable: true }
    }
});