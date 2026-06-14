import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TopicType } from '../../enums/topic-type.enum';

export class QueryTopicsDto {
  @ApiPropertyOptional({
    example: 'frontend-roadmap',
    description: 'Filter topics by roadmap ID.',
  })
  @IsOptional()
  @IsString()
  roadmapId?: string;

  @ApiPropertyOptional({
    enum: TopicType,
    example: TopicType.TOPIC,
    description: 'Filter topics by topic type.',
  })
  @IsOptional()
  @IsEnum(TopicType)
  type?: TopicType;
}
