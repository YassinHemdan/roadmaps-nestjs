import { ApiProperty } from '@nestjs/swagger';

export class PositionResponseDto {
  @ApiProperty({
    example: 100,
    description: 'X coordinate of the topic in the roadmap canvas.',
  })
  x: number;

  @ApiProperty({
    example: 200,
    description: 'Y coordinate of the topic in the roadmap canvas.',
  })
  y: number;
}
