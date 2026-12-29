import { EventPattern, Payload } from "@nestjs/microservices";
import { OrdersService } from "./orders.service.js";
import { Controller } from "@nestjs/common";

@Controller()
export class OrdersController {

    constructor(private readonly ordersService: OrdersService) { };

    @EventPattern("order-created")
    handleOrderCreated(@Payload() order: any) {

        this.ordersService.processOrder(order);

    };

};