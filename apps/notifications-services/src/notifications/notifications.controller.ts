import { NotificationsService } from "./notifications.service.js";
import { EventPattern, Payload } from "@nestjs/microservices";
import { Controller } from "@nestjs/common";

@Controller()
export class NotificationsController {

    constructor(private readonly notificationsService: NotificationsService) { };

    @EventPattern("order-created")
    handleOrderCreated(@Payload() order: any) {

        this.notificationsService.sendOrderCreatedEmail(order);

    };

    @EventPattern("payment-succeed")
    handlePaymentSucceed(@Payload() order: any) {

        this.notificationsService.sendPaymentSucceedEmail(order);

    };

};