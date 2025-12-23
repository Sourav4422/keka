import { Controller, Get, Post, Put } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
export class AttendanceController {


    constructor(private readonly attendanceService : AttendanceService){}

    @Post('check-in')
    checkIn(){
        
    }

    @Put('check-out')
    checkOut(){
        
    }

    @Get()
    workingHours(){
        
    }
}
