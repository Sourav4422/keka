import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';

@Injectable()
export class AttendanceService {

    constructor(private readonly prisma: PrismaService){}

    async checkIn(companyMemberId: string){
       const today = new Date();
        today.setHours(0, 0, 0, 0);

        const now = new Date();

        const lastEntry = await this.prisma.attendance.findFirst({
          where: {
            companyMemberId,
            date: today,
          },
          orderBy: { checkInTime: 'desc' },
        });

        
        if (lastEntry && !lastEntry.checkOutTime) {
          throw new Error('Please checkout before checking in again');
        }

        const lateTime = new Date();
        lateTime.setHours(9, 15, 0, 0);

        return this.prisma.attendance.create({
          data: {
            companyMemberId,
            date: today,
            checkInTime: now,
            isLate: now > lateTime,
            status: 'PRESENT',
          },
        });
         
    }


    async checkOut(companyMemberId: string) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const openEntry = await this.prisma.attendance.findFirst({
          where: {
            companyMemberId,
            date: today,
            checkOutTime: null,
          },
          orderBy: { checkInTime: 'desc' },
        });

        if (!openEntry) {
          throw new Error('No active check-in found');
        }

        return this.prisma.attendance.update({
          where: { id: openEntry.id },
          data: {
            checkOutTime: new Date(),
          },
        });
    }



    async getWorkingHours(companyMemberId: string,date: Date){
      date.setHours(0, 0, 0, 0);

      const records = await this.prisma.attendance.findMany({
        where: {
          companyMemberId,
          date,
          checkOutTime: { not: null },
        },
      });

      let totalMinutes = 0;

      for (const record of records) {
        const diff =
          record.checkOutTime!.getTime() - record.checkInTime.getTime();

        totalMinutes += Math.floor(diff / (1000 * 60));
      }

      return {
        date,
        totalMinutes,
        totalHours: (totalMinutes / 60).toFixed(2),
      };

    }

}
