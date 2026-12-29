import { EventPattern, Payload } from "@nestjs/microservices";
import { PaymentsService } from "./payments.service.js";
import { Controller } from "@nestjs/common";

@Controller()
export class PaymentsController {

    constructor(private readonly paymentsService: PaymentsService) { };

    @EventPattern("process-payment")
    handleProcessPayment(@Payload() order: any) {

        this.paymentsService.processPayment(order);

    };

};