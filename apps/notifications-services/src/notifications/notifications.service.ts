import { Injectable, Logger } from "@nestjs/common";

@Injectable()
export class NotificationsService {

    private readonly logger = new Logger(NotificationsService.name);

    sendOrderCreatedEmail(order: any) {

        this.logger.log(`Received Event From notification_queue -> order-created: ${JSON.stringify(order)}`);

        this.logger.log("Sending Order Created Email...");

    };

    sendPaymentSucceedEmail(order: any) {

        this.logger.log(`Received Event From notification_queue -> payment-succeed: ${JSON.stringify(order)}`);

        this.logger.log("Sending Payment Succeed Email...");

    };

};