import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class PositionDto {
  @ApiProperty({
    example: 100,
    description: 'X coordinate of the topic in the roadmap canvas.',
  })
  @IsNumber()
  x: number;

  @ApiProperty({
    example: 200,
    description: 'Y coordinate of the topic in the roadmap canvas.',
  })
  @IsNumber()
  y: number;
}
