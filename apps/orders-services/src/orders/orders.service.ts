import { NOTIFICATION_CLIENT, PAYMENT_CLIENT } from "../constants.js";
import { Inject, Injectable, Logger } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";

@Injectable()
export class OrdersService {

    private readonly logger = new Logger(OrdersService.name);

    constructor(
        @Inject(PAYMENT_CLIENT) private readonly paymentClient: ClientProxy,
        @Inject(NOTIFICATION_CLIENT) private readonly notificationClient: ClientProxy
    ) { };

    processOrder(order: any) {

        this.logger.log(`Received New Order From order_queue: ${JSON.stringify(order)}`);

        this.paymentClient.emit("process-payment", order);

        this.logger.log(`Emitted To payment_queue -> process-payment: ${JSON.stringify(order)}`);

        this.notificationClient.emit("order-created", order);

        this.logger.log("Emitted To notification_queue -> order-created");

    };

};