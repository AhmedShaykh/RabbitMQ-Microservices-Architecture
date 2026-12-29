import { Body, Controller, Post } from "@nestjs/common";
import { OrdersService } from "./orders.service.js";

@Controller("order")
export class OrdersController {

    constructor(private readonly ordersService: OrdersService) { };

    @Post()
    createOrder(@Body() order: any) {

        return this.ordersService.createOrder(order);

    };

};