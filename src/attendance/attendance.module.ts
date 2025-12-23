import { Global, Module } from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';

@Global() // optional but recommended
@Module({
  providers: [AttendanceService,PrismaService],
  controllers: [AttendanceController],
})
export class AttendanceModule {}

