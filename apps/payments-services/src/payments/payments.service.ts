import { Inject, Injectable, Logger } from "@nestjs/common";
import { NOTIFICATION_CLIENT } from "../constants.js";
import { ClientProxy } from "@nestjs/microservices";

@Injectable()
export class PaymentsService {

    private readonly logger = new Logger(PaymentsService.name);

    constructor(@Inject(NOTIFICATION_CLIENT) private readonly notificationClient: ClientProxy) { };

    processPayment(order: any) {

        this.logger.log(`Received Event From payment_queue -> process-payment: ${JSON.stringify(order)}`);

        this.logger.log("Payment In Process...");

        this.notificationClient.emit("payment-succeed", order);

        this.logger.log(`Emitted To notification_queue -> payment-succeed: ${JSON.stringify(order)}`);

    };

};