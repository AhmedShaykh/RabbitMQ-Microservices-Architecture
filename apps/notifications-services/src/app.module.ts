import { NotificationsModule } from "./notifications/notifications.module.js";
import { ConfigModule } from "@nestjs/config";
import { Module } from "@nestjs/common";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    NotificationsModule
  ]
})
export class AppModule { };