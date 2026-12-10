import { Inject, Injectable, Logger } from "@nestjs/common";
import { ORDER_SERVICE_RABBITMQ } from "../constants.js";
import { ClientProxy } from "@nestjs/microservices";

@Injectable()
export class OrdersService {

    private readonly logger = new Logger(OrdersService.name);

    constructor(@Inject(ORDER_SERVICE_RABBITMQ) private readonly client: ClientProxy) { };

    createOrder(order: any) {

        this.logger.log(`New Order Request Received: ${JSON.stringify(order)}`);

        this.client.emit("order-created", order);

        this.logger.log("Order Emitted To RabbitMQ (order_queue) -> order-created");

        return { message: "Order Sent to RabbitMQ", order };

    };

};